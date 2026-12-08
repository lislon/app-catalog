import type { Resource } from '@igstack/app-catalog-backend-core'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { UiSettingsContext } from '~/context/UiSettingsContext'

vi.mock('@tanstack/react-router', () => ({
  useSearch: vi.fn(() => ({})),
  useNavigate: vi.fn(() => vi.fn()),
  useRouter: vi.fn(() => ({
    state: { location: { pathname: '/app/soon-tool', search: {} } },
  })),
  useRouterState: vi.fn(() => '/app/soon-tool'),
  Link: ({
    children,
    params,
  }: {
    children?: React.ReactNode
    params?: { slug: string }
  }) => <a href={`/app/${params?.slug}`}>{children}</a>,
}))
vi.mock('~/modules/appCatalog/context/AppCatalogContext', () => ({
  useAppCatalogContext: vi.fn(() => ({
    approvalMethods: [],
    resources: [{ id: 'new-tool', slug: 'new-tool', displayName: 'New Tool' }],
  })),
}))
vi.mock('~/modules/appCatalog/hooks/useAppClickHistory', () => ({
  useAppClickHistory: vi.fn(() => ({ recordClick: vi.fn() })),
}))
vi.mock('~/modules/appCatalog/ui/detail/useCommunityToolCount', () => ({
  useCommunityToolCount: vi.fn(() => 0),
}))
vi.mock('~/modules/appCatalog/hooks/useUpdateApp', () => ({
  useUpdateApp: vi.fn(() => ({ mutate: vi.fn() })),
}))
vi.mock('~/modules/appCatalog/ui/context/AppCatalogFiltersContext', () => ({
  useAppCatalogFilters: vi.fn(() => ({
    state: { searchValue: '' },
    actions: {},
  })),
}))
vi.mock('~/modules/auth', () => ({ useUser: vi.fn(() => null) }))
vi.mock('~/modules/appCatalog/ui/detail/CommunitySection', () => ({
  CommunitySection: () => <div />,
}))
vi.mock('~/modules/appCatalog/ui/detail/usePendingCount', () => ({
  usePendingCount: () => 0,
}))

const { AppDetails } = await import('~/modules/appCatalog/ui/detail/AppDetails')

const app = {
  id: 'soon-tool',
  slug: 'soon-tool',
  displayName: 'Soon Tool',
  description: 'Does a thing.',
  appUrl: 'https://soon.example.com',
  upcoming: { comment: 'SSO is set up; the host is not live yet.' },
} as Resource

// An upcoming app's address does not answer, so the card must not offer it.
describe('AppDetails — upcoming app', () => {
  it('says it is not live and offers no link to the address', () => {
    render(
      <UiSettingsContext value={{}}>
        <AppDetails app={app} />
      </UiSettingsContext>,
    )

    expect(screen.getByText('Upcoming')).toBeInTheDocument()
    expect(
      screen.getByText('SSO is set up; the host is not live yet.'),
    ).toBeInTheDocument()
    expect(
      screen
        .queryAllByRole('link')
        .filter((a) => a.getAttribute('href') === app.appUrl),
    ).toEqual([])
  })
})
