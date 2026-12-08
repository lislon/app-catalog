import type {
  AppAccessRequest,
  AppApprovalMethod,
  Resource,
} from '@igstack/app-catalog-backend-core'
import {
  Bot,
  Check,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Settings,
  Users,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '~/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/ui/accordion'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/ui/table'
import { MarkdownText } from './MarkdownText'
import { PersonOrGroupBadge } from './PersonBadge'

// Constants
const COPY_FEEDBACK_DURATION = 2000

interface AccessRequestSectionProps {
  app: Resource
  approvalMethods: AppApprovalMethod[]
}

// Helper function for approval method icons
function getApprovalMethodIcon(
  type: 'service' | 'personTeam' | 'custom' | 'noAccessRequired' | 'unknown',
) {
  switch (type) {
    case 'service':
      return <Bot className="size-5 text-primary" />
    case 'personTeam':
      return <Users className="size-5 text-primary" />
    case 'custom':
    case 'noAccessRequired':
    case 'unknown':
      return <Settings className="size-5 text-primary" />
  }
}

/** Roles shown before the rest are folded behind the table's last row. */
const VISIBLE_ROLES = 5

/**
 * The roles table. A long list (dozens of roles) pushed the approval steps off
 * screen, so beyond {@link VISIBLE_ROLES} the rest sit behind a toggle.
 */
function RolesTable({
  roles,
}: {
  roles: NonNullable<AppAccessRequest['roles']>
}) {
  const [expanded, setExpanded] = useState(false)
  const collapsible = roles.length > VISIBLE_ROLES
  const shown = collapsible && !expanded ? roles.slice(0, VISIBLE_ROLES) : roles

  return (
    <div>
      <h4 className="mb-2 text-sm font-medium">Available Roles</h4>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="whitespace-nowrap">Role</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((role, idx) => (
              <TableRow key={`${role.displayName}-${idx}`}>
                <TableCell className="font-medium whitespace-nowrap">
                  {role.displayName}
                </TableCell>
                {/* `adminNotes` is the provisioning detail — the directory
                    group, the SSO app, the manual step. It reads as a note
                    under the description because the person granting the role
                    and the person asking for it read the same page. */}
                <TableCell className="text-sm text-muted-foreground">
                  {role.description || '—'}
                  {role.adminNotes && (
                    <div className="mt-1 text-xs italic text-muted-foreground/80">
                      Note: {role.adminNotes}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {/* The control is the table's last row, not a link under the
                table: a table whose border closes under its last data row
                reads as the complete list, and a standalone link below it
                went unnoticed. Same shape the search results use for their
                hidden sub-resources. */}
            {collapsible && (
              <TableRow>
                <TableCell colSpan={2} className="p-0">
                  {/* A real <button> filling the cell: the whole row is
                      clickable, and focus plus Enter/Space come from the
                      platform rather than from a key handler on a <tr>. */}
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpanded((v) => !v)}
                    // The focus ring is drawn INSIDE the border box: the
                    // table's container is `overflow-x-auto`, which clips an
                    // outline drawn outside it, and this button's edges are
                    // flush with that clip box on three sides.
                    className="flex w-full cursor-pointer items-center gap-2 p-2 text-left text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                  >
                    <MoreHorizontal className="size-4 shrink-0" />
                    {expanded
                      ? 'Show fewer roles'
                      : `Show all (${roles.length}) roles`}
                  </button>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

/**
 * Custom hook for handling copy-to-clipboard functionality with feedback
 * Includes proper cleanup to prevent memory leaks
 */
function useCopyToClipboard() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const copyToClipboard = useCallback(async (text: string, id: string) => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setError(null)

      // Set new timeout with cleanup
      timeoutRef.current = setTimeout(() => {
        setCopiedId(null)
      }, COPY_FEEDBACK_DURATION)
    } catch (err) {
      console.error('Failed to copy to clipboard:', err)
      setError('Failed to copy')

      // Clear error after duration
      timeoutRef.current = setTimeout(() => {
        setError(null)
      }, COPY_FEEDBACK_DURATION)
    }
  }, [])

  return { copiedId, error, copyToClipboard }
}

/**
 * Reusable copy button component with accessibility
 */
interface CopyButtonProps {
  onCopy: () => void
  isCopied: boolean
  ariaLabel: string
  className?: string
}

function CopyButton({
  onCopy,
  isCopied,
  ariaLabel,
  className,
}: CopyButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onCopy}
      className={className}
      aria-label={ariaLabel}
      title={isCopied ? 'Copied!' : 'Copy to clipboard'}
    >
      {isCopied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-600" />
          <span className="sr-only" role="status" aria-live="polite">
            Copied to clipboard
          </span>
        </>
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </Button>
  )
}

/**
 * Wording for an entry whose access route is not written down. Which one is
 * honest depends on whether a contact is actually rendered for the reader.
 */
const UNDOCUMENTED_WITH_CONTACT =
  'Access process not documented yet — contact the owner below to find out.'
const UNDOCUMENTED_WITHOUT_CONTACT =
  'Access process not documented yet, and no owner is listed for this app.'

/**
 * The entry's own `adminNotes`, served as `Resource.notes`: the provisioning
 * route an approver follows — the pipeline to run, the group to grant. It is
 * about the whole request rather than one role, so it gets its own block.
 */
function AdminNotes({ notes }: { notes: string }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-medium">Admin notes</h4>
      <div className="text-sm text-muted-foreground prose prose-sm max-w-none">
        <MarkdownText>{notes}</MarkdownText>
      </div>
    </div>
  )
}

/**
 * The frame every access state renders into, including the empty one — an
 * entry with no access data still gets the heading, because a missing box
 * reads as "nothing to do here" rather than "we have not documented this".
 */
function AccessBox({ children }: { children: ReactNode }) {
  return (
    // No frame and no heading. Both existed to mark this out as THE thing on a long
    // scrolling card; now it is its own tab, so the tab's label already says what
    // this is and the panel edge already bounds it. A box inside a box, under a
    // heading that repeats the tab you just clicked, is two statements of the same
    // fact and ink the reader has to look past.
    // A stable anchor for tests, because neither of the old handles survives: the
    // heading is gone, and a sub-resource page has no tab panel to read either.
    // Text and structure both move; this does not.
    <div data-access-section="" className="space-y-4">
      {children}
    </div>
  )
}

export function AccessRequestSection({
  app,
  approvalMethods,
}: AccessRequestSectionProps) {
  const { copiedId, copyToClipboard } = useCopyToClipboard()

  // Sub-resources carry their access data as top-level fields (`approverSlugs`,
  // `accessComments`, `ownerPersonSlug`) rather than in an `accessRequest`.
  // Without this fallback the whole section rendered nothing for them: the
  // person was told a request is needed and then shown no way to make one.
  const accessRequest = useMemo((): AppAccessRequest | undefined => {
    if (app.accessRequest) {
      // Approvers named on the entry rather than on its request still decide
      // it: without this they reached the MCP payload but never this tab.
      if (app.accessRequest.approverSlugs?.length || !app.approverSlugs?.length)
        return app.accessRequest
      return { ...app.accessRequest, approverSlugs: app.approverSlugs }
    }
    const approverSlugs = [
      ...new Set([
        ...(app.approverSlugs ?? []),
        ...(app.ownerPersonSlug ? [app.ownerPersonSlug] : []),
      ]),
    ]
    if (approverSlugs.length === 0 && !app.accessComments) return undefined
    // No approval method to name — the approvers below ARE the route.
    return {
      approvalMethodSlug: '',
      approverSlugs,
      comments: app.accessComments,
    }
  }, [
    app.accessRequest,
    app.approverSlugs,
    app.ownerPersonSlug,
    app.accessComments,
  ])

  const approvalMethod = approvalMethods.find(
    (m) => m.slug === accessRequest?.approvalMethodSlug,
  )

  // Read through a plain binding rather than depending on
  // `accessRequest?.requestPrompt` directly: the React Compiler cannot preserve a
  // manual memo whose dependency is an optional-chained member expression, so it
  // drops this useCallback and the button gets a new handler every render.
  const requestPrompt = accessRequest?.requestPrompt
  const handleCopyPrompt = useCallback(() => {
    if (requestPrompt) {
      copyToClipboard(requestPrompt, 'prompt')
    }
  }, [requestPrompt, copyToClipboard])

  // Nothing is written down anywhere: no `accessRequest`, no approvers, no
  // owner, no comments. This used to `return null`, so the card showed no
  // "How to get access" box at all and the reader could not tell an
  // undocumented entry from one that needs no request (#181). Keep the box and
  // say plainly that we do not know.
  if (!accessRequest) {
    return (
      <AccessBox>
        <p className="text-sm text-muted-foreground">
          {UNDOCUMENTED_WITHOUT_CONTACT}
        </p>
        {/* No request route written down, but a provisioning note still is:
            that note is then the only thing on the page that says how the
            access gets granted, so it cannot hang off `accessRequest`. */}
        {app.notes && <AdminNotes notes={app.notes} />}
      </AccessBox>
    )
  }

  // Access UX (#31): some methods carry no clickable target — `noAccessRequired`
  // (open), `unknown` (undocumented), and bare `custom` with no comments. The
  // old UI rendered nothing for `custom`, leaving a blank/dead section. Instead
  // surface an explicit, actionable line so the user is never stranded:
  //  - open  → "No request needed — just open it."
  //  - unknown / undocumented custom → route them to the owner (shown below).
  const isOpen = approvalMethod?.type === 'noAccessRequired'
  const hasWrittenSteps = Boolean(
    accessRequest.requestPrompt || accessRequest.comments,
  )
  const isUndocumented =
    approvalMethod?.type === 'unknown' ||
    (approvalMethod?.type === 'custom' && !hasWrittenSteps)
  // "the owner below" is either the Approvers block in this box or the owner
  // block further down the detail page, and BOTH are conditional — so an entry
  // with neither was telling the reader to go and contact nobody.
  const hasContact =
    (accessRequest.approverSlugs?.length ?? 0) > 0 ||
    Boolean(app.ownerPersonSlug)
  // Two-step: has a primary request action AND follow-up post-approval steps
  const isTwoStep = Boolean(
    hasWrittenSteps && accessRequest.postApprovalInstructions,
  )

  return (
    <AccessBox>
      {isOpen && (
        <p className="text-sm font-medium text-primary">
          ✓ Open to everyone — no request needed. Just open it.
        </p>
      )}

      {isUndocumented && (
        <p className="text-sm text-muted-foreground">
          {hasContact
            ? UNDOCUMENTED_WITH_CONTACT
            : UNDOCUMENTED_WITHOUT_CONTACT}
        </p>
      )}

      {isTwoStep && (
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-primary bg-primary/10 rounded-full px-2.5 py-0.5">
            Step 1
          </span>
          <span className="text-xs text-muted-foreground">Request access</span>
        </div>
      )}

      {/* Approval Method */}
      {approvalMethod && approvalMethod.type !== 'custom' && (
        <div className="flex items-center gap-2">
          {approvalMethod.type === 'service' && approvalMethod.config.url ? (
            <>
              <a
                href={approvalMethod.config.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors"
                title={approvalMethod.config.url}
              >
                <div>{getApprovalMethodIcon(approvalMethod.type)}</div>
                <div className="font-medium">{approvalMethod.displayName}</div>
              </a>
              <a
                href={approvalMethod.config.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
                title={approvalMethod.config.url}
              >
                <ExternalLink className="size-4" />
              </a>
            </>
          ) : (
            <>
              <div>{getApprovalMethodIcon(approvalMethod.type)}</div>
              <div className="font-medium">{approvalMethod.displayName}</div>
            </>
          )}
        </div>
      )}

      {/* Request Prompt - Inline */}
      {accessRequest.requestPrompt && (
        <div className="text-sm inline-flex items-center gap-2">
          <span className="whitespace-nowrap shrink-0">Request Prompt:</span>
          <span className="prose prose-sm inline [&>*]:inline [&>*]:m-0">
            <MarkdownText>{accessRequest.requestPrompt}</MarkdownText>
          </span>
          <CopyButton
            onCopy={handleCopyPrompt}
            isCopied={copiedId === 'prompt'}
            ariaLabel="Copy request prompt"
            className="h-6 w-6 p-0 shrink-0"
          />
        </div>
      )}

      {/* Comments */}
      {accessRequest.comments && (
        <div className="text-sm text-muted-foreground prose prose-sm max-w-none">
          <MarkdownText>{accessRequest.comments}</MarkdownText>
        </div>
      )}

      {accessRequest.roles && accessRequest.roles.length > 0 && (
        <RolesTable roles={accessRequest.roles} />
      )}

      {/* After the roles, because the groups and pipelines it names are what
          the roles above are granted through. */}
      {app.notes && <AdminNotes notes={app.notes} />}

      {/* Approvers */}
      {accessRequest.approverSlugs &&
        accessRequest.approverSlugs.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-medium">Approvers</h4>
            <div className="flex flex-wrap gap-2">
              {accessRequest.approverSlugs.map((slug) => (
                <PersonOrGroupBadge key={slug} slug={slug} />
              ))}
            </div>
          </div>
        )}

      {/* Post-Approval Instructions */}
      {accessRequest.postApprovalInstructions &&
        (isTwoStep ? (
          // Two-step apps: show Step 2 prominently, always expanded
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-primary bg-primary/10 rounded-full px-2.5 py-0.5">
                Step 2
              </span>
              <span className="text-xs text-muted-foreground">
                After approval
              </span>
            </div>
            <div className="text-sm text-muted-foreground prose prose-sm max-w-none [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
              <MarkdownText>
                {accessRequest.postApprovalInstructions}
              </MarkdownText>
            </div>
          </div>
        ) : (
          // Single-step apps: keep collapsible accordion (secondary info)
          <Accordion type="single" collapsible>
            <AccordionItem
              value="post-approval"
              className="border rounded-lg px-4"
            >
              <AccordionTrigger className="text-sm hover:no-underline py-3">
                Post-Approval Instructions
              </AccordionTrigger>
              <AccordionContent className="pb-3">
                <div className="text-sm text-muted-foreground prose prose-sm max-w-none [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
                  <MarkdownText>
                    {accessRequest.postApprovalInstructions}
                  </MarkdownText>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}

      {/* Documentation URLs — box level: they cover the whole process,
          not one step, so they come after Step 2 */}
      {accessRequest.urls && accessRequest.urls.length > 0 && (
        <div>
          <h4 className="mb-2 text-sm font-medium">Documentation</h4>
          <div className="flex flex-col gap-1.5">
            {accessRequest.urls.map((urlObj, idx) => (
              <a
                key={`${urlObj.url}-${idx}`}
                href={urlObj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1.5"
              >
                {urlObj.label || urlObj.url}
                <ExternalLink className="size-3" />
              </a>
            ))}
          </div>
        </div>
      )}
    </AccessBox>
  )
}
