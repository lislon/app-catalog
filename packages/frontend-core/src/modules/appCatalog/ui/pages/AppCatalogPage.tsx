import type { Resource } from '@igstack/app-catalog-backend-core'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Suspense, lazy, useCallback, useEffect, useMemo } from 'react'
import { useAppCatalogContext } from '../../context/AppCatalogContext'
import { useAppCatalogFilters } from '../context/AppCatalogFiltersContext'
import { AppCatalogGrid } from '../catalog/AppCatalogGrid'
import { AttributionFooter } from '../catalog/AttributionFooter'

// The detail card (and the markdown stack it renders) stays out of the bundle
// every visitor loads first (#120). The page fetches it after its first paint,
// so the first click on a row does not wait for the chunk.
const loadAppDetailPanel = () => import('../catalog/AppDetailPanel')

/** Resolves once the detail card's chunk is loaded. */
export const preloadAppDetailPanel = (): Promise<void> =>
  loadAppDetailPanel().then(() => undefined)

const AppDetailPanel = lazy(() =>
  loadAppDetailPanel().then((m) => ({ default: m.AppDetailPanel })),
)

export function AppCatalogPage({
  selectedSlug,
  selectedSubSlug: subPageSlug,
}: { selectedSlug?: string; selectedSubSlug?: string } = {}) {
  const { resources, isLoadingApps } = useAppCatalogContext()
  const { state: filterState, actions } = useAppCatalogFilters()
  const navigate = useNavigate()

  // Selected app comes from the route path (/app/<slug>); undefined = nothing open
  const selectedAppSlug = selectedSlug

  // Search value from context (module-scoped, see AppCatalogFiltersContext)
  const search = useSearch({ strict: false })

  // Two distinct states, deliberately on different parts of the URL:
  //  - `?sub=<slug>`             the parent's detail, singled out to one child
  //  - `/app/<slug>/sub/<child>` that child's OWN page, with its access chain
  // Clicking a matched sub-resource in the search results reaches the first;
  // clicking its name in the parent's table reaches the second.
  const highlightSubSlug = search.sub

  const handleSubClick = useCallback(
    (parentSlug: string, subSlug: string) => {
      void navigate({
        to: '/app/$slug',
        params: { slug: parentSlug },
        search: (prev) => ({ ...prev, sub: subSlug }),
      })
    },
    [navigate],
  )

  const handleBackToParent = useCallback(() => {
    // Leave the sub-resource's page for its parent's detail, keeping `?sub=` so
    // the row the user came from stays singled out — going "back" shouldn't
    // dump them into all forty-seven siblings.
    if (selectedAppSlug) {
      void navigate({
        to: '/app/$slug',
        params: { slug: selectedAppSlug },
        search: (prev) => ({ ...prev, sub: subPageSlug }),
      })
    }
  }, [navigate, selectedAppSlug, subPageSlug])

  const searchValue = filterState.searchValue
  const setSearchValue = actions.setSearchValue

  // Get root resources for display (children surface through search)
  const rootResources = useMemo(
    () => resources.filter((r) => !r.parentSlug),
    [resources],
  )

  /**
   * What the grid actually shows, memoized because its IDENTITY matters.
   *
   * Filtering inline in the JSX produced a new array on every render, and the
   * grid keys four `useMemo`s off this prop (the slug index, "new this week",
   * the browse list and its area grouping). A fresh identity invalidated all
   * four on every keystroke — recomputed even while searching, when the
   * discovery spine they feed is not on screen. The search box lives in a
   * context above this component, so every keystroke re-renders here.
   */
  const visibleRootResources = useMemo(
    () =>
      rootResources.filter((a) => filterState.showDeprecated || !a.deprecated),
    [rootResources, filterState.showDeprecated],
  )

  useEffect(() => {
    void preloadAppDetailPanel()
  }, [])

  // Dev-only skew warning: data arrived (resources > 0) but nothing is top-level
  // (rootResources === 0). That fingerprints a frontend/backend-core version skew
  // or a stale service worker — NOT a normal empty search/filter (those still have
  // rootResources). Guarded to dev so prod users never see it.
  useEffect(() => {
    if (
      import.meta.env.DEV &&
      !isLoadingApps &&
      resources.length > 0 &&
      rootResources.length === 0
    ) {
      console.warn(
        `[app-catalog] Loaded ${resources.length} resources but 0 are top-level — ` +
          `likely a frontend/backend-core version skew or a stale service worker. ` +
          `Check the version footer (be X / fe Y) and hard-reload.`,
      )
    }
  }, [isLoadingApps, resources.length, rootResources.length])

  // #22: alias → canonical redirect. When an app is renamed its old slug is
  // kept in `aliases[]`. If the URL slug matches no canonical slug but does
  // match some app's alias, redirect (replace) to that app's canonical slug so
  // old bookmarks resolve instead of showing a blank catalog. Guard on a real
  // canonical miss so we never fight the normal detail-open path. Note: this is
  // a client-side SPA redirect (replace), not an HTTP 301 — see #22.
  useEffect(() => {
    if (!selectedAppSlug || resources.length === 0) return
    const canonical = resources.some((r) => r.slug === selectedAppSlug)
    if (canonical) return
    const aliased = resources.find((r) => r.aliases?.includes(selectedAppSlug))
    if (aliased) {
      void navigate({
        to: '/app/$slug',
        params: { slug: aliased.slug },
        search: (prev) => prev,
        replace: true,
      })
    }
  }, [selectedAppSlug, resources, navigate])

  const handleAppClick = (app: Resource) => {
    void navigate({
      to: '/app/$slug',
      params: { slug: app.slug },
      search: (prev) => prev,
    })
  }

  const handleLaunch = (app: Resource) => {
    if (app.appUrl && !app.upcoming)
      window.open(app.appUrl, '_blank', 'noopener,noreferrer')
  }

  // The app whose detail card is open over the catalog backdrop.
  /**
   * Strip the card's own params once no card is open.
   *
   * Clearing them inside the close handler does not hold: `useUrlSyncedState` only
   * ever pushes its state OUT to the url, so the tab strip — still mounted for one
   * more render — sees the url disagreeing with its own state and writes `tab` straight
   * back. Two owners, and the one on its way out gets the last word. Measured on a
   * live host: `?tab=notes` survived the close every time.
   *
   * Doing it here instead means one owner decides, and it decides AFTER the strip has
   * gone, so there is nothing left to argue with. Only the card's params go; the
   * catalog's own state (filters, recents, the deprecated toggle) outlives any card.
   */
  useEffect(() => {
    if (selectedSlug || subPageSlug) return
    const stale = ['tab', 'sub', 'qj'].filter(
      (key) => (search as Record<string, unknown>)[key] !== undefined,
    )
    if (stale.length === 0) return
    void navigate({
      to: '/',
      replace: true,
      search: (prev) => {
        const next = { ...(prev as Record<string, unknown>) }
        for (const key of stale) delete next[key]
        return next
      },
    })
  }, [selectedSlug, subPageSlug, search, navigate])

  const selectedApp = useMemo(
    () =>
      selectedAppSlug
        ? (resources.find((r) => r.slug === selectedAppSlug) ?? null)
        : null,
    [selectedAppSlug, resources],
  )

  // …and the sub-resource whose OWN page is open (`/app/<slug>/sub/<child>`).
  // `?sub=` deliberately does NOT land here: that state stays on the parent's
  // detail with the child singled out in its table.
  const selectedSub = useMemo(() => {
    if (!subPageSlug || !selectedApp) return null
    return (
      resources.find(
        (r) => r.slug === subPageSlug && r.parentSlug === selectedApp.slug,
      ) ?? null
    )
  }, [subPageSlug, selectedApp, resources])

  if (isLoadingApps) {
    return <div className="py-6 text-muted-foreground">Loading…</div>
  }

  // The catalog is one persistent shell (#38): the discovery spine or, while
  // typing, the in-place results list — both handled inside AppCatalogGrid, so
  // searching never swaps containers and the hero never moves. It owns vertical
  // scroll (MainLayout is h-screen/overflow-hidden), and `scrollbar-gutter:
  // stable` reserves the track so a shorter results list doesn't shift the hero
  // sideways when the scrollbar disappears.
  return (
    // `pb-24` lives here, on whatever ends up last — the footer when the app
    // configures one, the final card row otherwise — so nothing sits flush
    // against the bottom edge or under the floating support bubble.
    <div className="flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable] pb-24">
      <AppCatalogGrid
        apps={visibleRootResources}
        // All resources incl. children — so search matches sub-resources
        // (e.g. a cloud account) and surfaces their parent.
        allResources={resources}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onAppClick={handleAppClick}
        onSubClick={handleSubClick}
        onLaunch={handleLaunch}
        detailOpen={selectedApp !== null}
        selectedSubSlug={highlightSubSlug}
      />
      {/* Outside the grid's 1000px column so its rule spans the full width. */}
      <AttributionFooter />
      {/* #38 item B: the detail as a card over the catalog backdrop. */}
      {selectedApp && (
        <Suspense fallback={null}>
          <AppDetailPanel
            app={selectedApp}
            subResource={selectedSub}
            onClose={() => void navigate({ to: '/' })}
            onAppClick={handleAppClick}
            onBackToParent={handleBackToParent}
          />
        </Suspense>
      )}
    </div>
  )
}
