import { getDbClient } from '../../db/client'
import type { Prisma } from '../../generated/prisma/client'
import type {
  AppApprovalMethod,
  AppCatalogData,
  AppCategory,
  CatalogMcpServer,
  GroupingTagDefinition,
  Resource,
} from '../../types/common/appCatalogTypes'
import type {
  PersonTeamConfig,
  ServiceConfig,
} from '../../types/common/approvalMethodTypes'
import type { Group, Person } from '../../types/common/personGroupTypes'
import { omit } from 'radashi'
import { computeFreshness } from './freshness'
import {
  ensureSourceUrls,
  syncSourceLinks,
  toSourceReference,
} from '../sources/sourcesDb'

/** Prisma query result for DbResource with sourceLinks included (used by rowToResource) */
type ResourceRowWithSourceLinks = Prisma.DbResourceGetPayload<{
  include: { sourceLinks: { include: { sourceUrl: true } } }
}>

function capitalize(word: string): string {
  if (!word) return word
  return word.charAt(0).toUpperCase() + word.slice(1)
}

export async function getGroupingTagDefinitionsFromPrisma(): Promise<
  GroupingTagDefinition[]
> {
  const prisma = getDbClient()

  // Fetch all tag definitions
  const rows = await prisma.dbAppTagDefinition.findMany()

  // Fetch all resources to count tag usage
  const resources = await prisma.dbResource.findMany({
    select: { tags: true },
  })

  // Count tag values across all resources
  const tagCounts = new Map<string, Map<string, number>>()

  for (const resource of resources) {
    const tags = (resource.tags as unknown as string[] | null) ?? []
    for (const tag of tags) {
      const [prefix, value] = tag.split(':')
      if (prefix && value) {
        if (!tagCounts.has(prefix)) {
          tagCounts.set(prefix, new Map())
        }
        const prefixCounts = tagCounts.get(prefix)!
        prefixCounts.set(value, (prefixCounts.get(value) ?? 0) + 1)
      }
    }
  }

  // Sort values by count and return definitions
  return rows.map((row) => {
    const definition = omit(row, ['id', 'updatedAt', 'createdAt'])
    const counts = tagCounts.get(definition.prefix) ?? new Map()

    // Sort values by count (descending)
    const sortedValues = [...definition.values].sort((a, b) => {
      const countA = counts.get(a.value) ?? 0
      const countB = counts.get(b.value) ?? 0
      return countB - countA
    })

    return {
      ...definition,
      values: sortedValues,
    }
  })
}

/**
 * Every approval method for the main catalog payload. A service desk's `portal`
 * (its forms and their fields) is dropped: across a hundred desks it outweighs
 * the rest of the payload, and only the Service Desks view reads it, through
 * `getServiceDesksFromPrisma`.
 */
export async function getApprovalMethodsFromPrisma(): Promise<
  AppApprovalMethod[]
> {
  return (await getAllApprovalMethodsFromPrisma()).map((method) => {
    if (method.type !== 'service' || !method.config.portal) return method
    const { portal: _portal, ...config } = method.config
    return { ...method, config }
  })
}

/** The `service` approval methods with their portals, for the Service Desks view. */
export async function getServiceDesksFromPrisma(): Promise<
  Extract<AppApprovalMethod, { type: 'service' }>[]
> {
  return (await getAllApprovalMethodsFromPrisma()).filter(
    (m): m is Extract<AppApprovalMethod, { type: 'service' }> =>
      m.type === 'service',
  )
}

async function getAllApprovalMethodsFromPrisma(): Promise<AppApprovalMethod[]> {
  const prisma = getDbClient()

  // Fetch all approval methods
  const rows = await prisma.dbApprovalMethod.findMany()

  return rows.map((row) => {
    // Handle discriminated union by explicitly narrowing based on type
    const baseFields = {
      slug: row.slug,
      displayName: row.displayName,
      ...(row.shortName ? { shortName: row.shortName } : {}),
    }

    // Provide default empty config if null, as AppApprovalMethod discriminated union requires config
    const config = row.config ?? {}

    switch (row.type) {
      case 'service':
        return {
          ...baseFields,
          type: 'service' as const,
          config: config as ServiceConfig,
        }
      case 'custom':
        return {
          ...baseFields,
          type: 'custom' as const,
          config: config,
        }
      case 'noAccessRequired':
        return {
          ...baseFields,
          type: 'noAccessRequired' as const,
          config: config,
        }
      case 'unknown':
        return {
          ...baseFields,
          type: 'unknown' as const,
          config: config,
        }
      case 'personTeam':
        // The people named on the entry are the route; the UI names it and
        // lists them, where `custom` would render no route row at all.
        return {
          ...baseFields,
          type: 'personTeam' as const,
          config: config as PersonTeamConfig,
        }
    }
  })
}

export function rowToResource(row: ResourceRowWithSourceLinks): Resource {
  const accessRequest =
    row.accessRequest as unknown as Resource['accessRequest']
  const teams = (row.teams as unknown as string[] | null) ?? []
  const tags = (row.tags as unknown as Resource['tags']) ?? []
  const screenshotIds =
    (row.screenshotIds as unknown as Resource['screenshotIds']) ?? []
  const sources = row.sourceLinks.map((link) =>
    toSourceReference(link.sourceUrl),
  )
  const notes = row.notes == null ? undefined : row.notes
  const background = row.background == null ? undefined : row.background
  const appUrl = row.appUrl == null ? undefined : row.appUrl
  const iconName = row.iconName == null ? undefined : row.iconName
  const abbreviation = row.abbreviation == null ? undefined : row.abbreviation
  const nicknames = (row.nicknames as unknown as string[] | null)?.length
    ? row.nicknames
    : undefined
  const deprecated =
    row.deprecated == null
      ? undefined
      : (row.deprecated as unknown as Resource['deprecated'])
  const upcoming =
    row.upcoming == null
      ? undefined
      : (row.upcoming as unknown as Resource['upcoming'])
  const aiPrompt = row.aiPrompt == null ? undefined : row.aiPrompt
  const aiMemory = row.aiMemory == null ? undefined : row.aiMemory
  const urlIssues = (row.urlIssues as unknown as string[] | null)?.length
    ? row.urlIssues
    : undefined
  const tiers =
    row.tiers == null ? undefined : (row.tiers as unknown as Resource['tiers'])
  const quickJumps =
    row.quickJumps == null
      ? undefined
      : (row.quickJumps as unknown as Resource['quickJumps'])
  const claims =
    row.claims == null
      ? undefined
      : (row.claims as unknown as Resource['claims'])
  const freshness = computeFreshness({
    lastCheckedAt: row.lastCheckedAt ? row.lastCheckedAt.toISOString() : null,
    nextCheckAfter: row.nextCheckAfter
      ? row.nextCheckAfter.toISOString()
      : null,
    lastContentChangeAt: row.lastContentChangeAt
      ? row.lastContentChangeAt.toISOString()
      : null,
  })

  return {
    id: row.id,
    slug: row.slug,
    type: row.type,
    displayName: row.displayName,
    abbreviation,
    nicknames,
    description: row.description,
    accessRequest,
    teams,
    notes,
    background,
    tags,
    appUrl,
    iconName,
    screenshotIds,
    sources,
    deprecated,
    upcoming,
    aiPrompt,
    aiMemory,
    urlIssues,
    tiers,
    quickJumps,
    claims,
    childrenLabel: row.childrenLabel ?? undefined,
    // Fields from former SubResource
    parentSlug: row.parentSlug ?? undefined,
    tier: row.tier ?? undefined,
    aliases: row.aliases.length ? row.aliases : undefined,
    ownerPersonSlug: row.ownerPersonSlug ?? undefined,
    approverSlugs: row.approverSlugs.length ? row.approverSlugs : undefined,
    accessComments: row.accessComments ?? undefined,
    extra: row.extra ? row.extra : undefined,
    // Only surface freshness once the app has actually been scanned.
    freshness: freshness.lastCheckedAt ? freshness : undefined,
    createdAt: row.createdAt.toISOString(),
  }
}

export async function getResourcesFromPrisma(): Promise<Resource[]> {
  const prisma = getDbClient()

  const rows = await prisma.dbResource.findMany({
    include: {
      sourceLinks: { include: { sourceUrl: true }, orderBy: { url: 'asc' } },
    },
  })

  return rows.map(rowToResource)
}

/** @deprecated Use getResourcesFromPrisma instead */
export const getAppsFromPrisma = getResourcesFromPrisma

export interface UpdateAppInput {
  id: string
  data: {
    displayName?: string
    abbreviation?: string | null
    slug?: string
    appUrl?: string
    description?: string
    sources?: string[]
    aiPrompt?: string | null
  }
}

export async function updateApp(input: UpdateAppInput): Promise<Resource> {
  const prisma = getDbClient()
  const { id, data } = input

  const updatePayload: {
    displayName?: string
    abbreviation?: string | null
    slug?: string
    appUrl?: string
    description?: string
    aiPrompt?: string | null
  } = {}
  if (data.displayName !== undefined)
    updatePayload.displayName = data.displayName
  if (data.abbreviation !== undefined)
    updatePayload.abbreviation = data.abbreviation
  if (data.slug !== undefined) updatePayload.slug = data.slug
  if (data.appUrl !== undefined) updatePayload.appUrl = data.appUrl
  if (data.description !== undefined)
    updatePayload.description = data.description
  if (data.aiPrompt !== undefined) updatePayload.aiPrompt = data.aiPrompt

  const updated = await prisma.dbResource.update({
    where: { id },
    data: updatePayload,
    include: {
      sourceLinks: { include: { sourceUrl: true }, orderBy: { url: 'asc' } },
    },
  })

  if (data.sources !== undefined) {
    const urls = [...new Set(data.sources.map((u) => u.trim()).filter(Boolean))]

    // Ensure Source and SourceUrl rows exist without overwriting schedules
    await ensureSourceUrls(prisma, urls)

    // Sync this resource's links only (pass allOwners to handle sources: [])
    const linkRows = urls.map((url) => ({ owner: updated.id, url }))
    await syncSourceLinks(
      prisma,
      'DbResourceSourceUrl',
      'resourceId',
      linkRows,
      new Set([updated.id]),
    )

    const refetched = await prisma.dbResource.findUnique({
      where: { id },
      include: {
        sourceLinks: { include: { sourceUrl: true }, orderBy: { url: 'asc' } },
      },
    })
    if (!refetched) throw new Error('Resource not found after update')
    return rowToResource(refetched)
  }

  return rowToResource(updated)
}

export interface UpdateAiMemoryInput {
  /** Resource id (DB id, not slug) */
  id: string
  /** New value for aiMemory. Pass null to clear. */
  aiMemory: string | null
}

/**
 * Updates the AI-owned scratchpad for a resource.
 * This mutation is intentionally separate from updateApp so AI agents can
 * write knowledge without a full MR cycle. It does NOT touch aiPrompt.
 */
export async function updateAiMemory(
  input: UpdateAiMemoryInput,
): Promise<Resource> {
  const prisma = getDbClient()
  const updated = await prisma.dbResource.update({
    where: { id: input.id },
    data: { aiMemory: input.aiMemory },
    include: {
      sourceLinks: { include: { sourceUrl: true }, orderBy: { url: 'asc' } },
    },
  })
  return rowToResource(updated)
}

export function deriveCategories(resources: Resource[]): AppCategory[] {
  const tagSet = new Set<string>()
  for (const resource of resources) {
    for (const tag of resource.tags ?? []) {
      const normalized = tag.trim().toLowerCase()
      if (normalized) tagSet.add(normalized)
    }
  }
  const categories: AppCategory[] = [{ id: 'all', name: 'All' }]
  for (const tag of Array.from(tagSet).sort()) {
    categories.push({ id: tag, name: capitalize(tag) })
  }
  return categories
}

export async function getPersonsFromPrisma(): Promise<Person[]> {
  const prisma = getDbClient()
  const rows = await prisma.dbPerson.findMany()
  return rows.map((row) => ({
    slug: row.slug,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email ?? undefined,
  }))
}

export async function getGroupsFromPrisma(): Promise<Group[]> {
  const prisma = getDbClient()
  const rows = await prisma.dbGroup.findMany({
    include: { memberships: true },
  })
  return rows.map((row) => ({
    slug: row.slug,
    displayName: row.displayName ?? undefined,
    email: row.email ?? undefined,
    memberSlugs: row.memberships.map((m) => m.personSlug),
  }))
}

/** MCP servers from the boot sync, sorted by display name, sources with pulse. */
export async function getMcpServersFromPrisma(): Promise<CatalogMcpServer[]> {
  const rows = await getDbClient().dbMcpServer.findMany({
    include: {
      sourceLinks: { include: { sourceUrl: true }, orderBy: { url: 'asc' } },
    },
    orderBy: { displayName: 'asc' },
  })
  return rows.map((row) => ({
    slug: row.slug,
    displayName: row.displayName,
    description: row.description,
    category: row.category,
    aliases: row.aliases,
    status: row.status as CatalogMcpServer['status'],
    access: row.access as CatalogMcpServer['access'],
    writeNote: row.writeNote ?? undefined,
    sensitiveData: row.sensitiveData ?? undefined,
    requiredAppSlugs: row.requiredAppSlugs,
    auth: row.auth as CatalogMcpServer['auth'],
    transport: row.transport as CatalogMcpServer['transport'],
    tools: row.tools as CatalogMcpServer['tools'],
    ownerSlug: row.ownerSlug ?? undefined,
    support: (row.support as CatalogMcpServer['support']) ?? undefined,
    sources: row.sourceLinks.map((link) => toSourceReference(link.sourceUrl)),
  }))
}

export async function getAppCatalogData(
  getResourcesOptional?: () => Promise<Resource[]>,
): Promise<AppCatalogData> {
  const resources = getResourcesOptional
    ? await getResourcesOptional()
    : await getResourcesFromPrisma()

  return {
    resources,
    mcpServers: await getMcpServersFromPrisma(),
    tagsDefinitions: await getGroupingTagDefinitionsFromPrisma(),
    approvalMethods: await getApprovalMethodsFromPrisma(),
    persons: await getPersonsFromPrisma(),
    groups: await getGroupsFromPrisma(),
  }
}
