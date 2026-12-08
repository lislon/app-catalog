# @igstack/app-catalog-backend-core

## 6.17.2

### Patch Changes

- [#347](https://github.com/lislon/app-catalog/pull/347) [`afb91bd`](https://github.com/lislon/app-catalog/commit/afb91bd4f6d4e729527bd9822b8265cf7ae9c762) Thanks [@lislon](https://github.com/lislon)! - A person-based access route keeps its type and every route keeps its short name when the catalog is read back, so the Access tab names the route and its approvers.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.17.2
  - @igstack/app-catalog-table-sync@6.17.2

## 6.17.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.17.1
  - @igstack/app-catalog-table-sync@6.17.1

## 6.17.0

### Minor Changes

- [#345](https://github.com/lislon/app-catalog/pull/345) [`14eb952`](https://github.com/lislon/app-catalog/commit/14eb952fe063fb2acc8dc4411766a04d0b82ef98) Thanks [@lislon](https://github.com/lislon)! - A resource can be marked `upcoming: { comment }` while it is announced but not live yet. Its card shows an "Upcoming" pill and offers no link to `appUrl`: the launch button is hidden, and the detail card shows the name as plain text with a "Not live yet" notice carrying the comment. Remove the field once the app answers.
  - Schema: a new nullable `upcoming` Json column on `DbResource`; `prisma db push` is additive.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.17.0
  - @igstack/app-catalog-table-sync@6.17.0

## 6.16.0

### Minor Changes

- [#344](https://github.com/lislon/app-catalog/pull/344) [`adc0f1e`](https://github.com/lislon/app-catalog/commit/adc0f1e9f8f436a53cca59190dd206b502dbc49b) Thanks [@lislon](https://github.com/lislon)! - A new "MCP servers" tab: search MCP servers by what they do, see each one's safety (read/write, needs access, sensitive data), and install it into your AI (Claude Code, Cursor, Gemini) with one click or a copied prompt; plus a shareable cart. Sources are now stored once per URL and shared between apps and MCP servers.
  - The tab replaces the `/mcp` docs page and the header's MCP button.
  - A deployment with no MCP servers answers `/mcp` with not found and shows no tab.
  - `AppCatalogData` has a new `mcpServers` field. A client reading a cached copy from an older build should treat it as optional.
  - `McpCatalogConfig` has a new `catalogMcpAvailable` flag (default `false`); set it when the deployment serves the catalog's own MCP endpoint, so install prompts point the AI at it.
  - MCP server slugs must match `^[a-z0-9][a-z0-9-]*$`; the boot sync rejects others.
  - Upgrade note: the `SourceReference` table is kept as an inert stub (no relations, not read or written), so a plain `prisma db push` stays additive on databases that hold rows. Drop it deliberately when you no longer need its data.

### Patch Changes

- Updated dependencies [[`adc0f1e`](https://github.com/lislon/app-catalog/commit/adc0f1e9f8f436a53cca59190dd206b502dbc49b)]:
  - @igstack/app-catalog-shared-core@6.16.0
  - @igstack/app-catalog-table-sync@6.16.0

## 6.15.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.15.0
  - @igstack/app-catalog-table-sync@6.15.0

## 6.14.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.14.0
  - @igstack/app-catalog-table-sync@6.14.0

## 6.13.1

### Patch Changes

- [#341](https://github.com/lislon/app-catalog/pull/341) [`ed183c9`](https://github.com/lislon/app-catalog/commit/ed183c9fe94ba98e0fe8e0cbd7ada7b6e5e05ba0) Thanks [@lislon](https://github.com/lislon)! - Republish backend-core: the 6.13.0 release reported it as published, but the registry never served it (404, `latest` stayed on 6.12.4); the other five packages are on 6.13.0. No code change.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.13.1
  - @igstack/app-catalog-table-sync@6.13.1

## 6.13.0

### Minor Changes

- [#340](https://github.com/lislon/app-catalog/pull/340) [`c97b84d`](https://github.com/lislon/app-catalog/commit/c97b84d7782a1f9eb0abf0936e8063d568ec5bbf) Thanks [@lislon](https://github.com/lislon)! - Service Desks view searches every desk's forms. A `service` approval method can carry a `portal`: its key, area, request forms and the fields each form asks for. Search ranks a key match first, then the desk name, then descriptions, then dropdown options, and rereads queries typed on the Cyrillic keyboard layout. With no search, desks are grouped by area with a contents list. A desk's card (Overview and Behind this card) opens from a result and lives in the URL (`?desk=&form=`). Portals ride on the new `appCatalog.getServiceDesks` query; `appCatalog.getData` leaves them out.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.13.0
  - @igstack/app-catalog-table-sync@6.13.0

## 6.12.4

### Patch Changes

- [#339](https://github.com/lislon/app-catalog/pull/339) [`ae5b928`](https://github.com/lislon/app-catalog/commit/ae5b928528de8a6ec14f2b0b759de35f0bb3ee4a) Thanks [@lislon](https://github.com/lislon)! - Republish: the 6.12.3 backend-core publish was reported as successful but never reached the registry. No code change.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.12.4
  - @igstack/app-catalog-table-sync@6.12.4

## 6.12.3

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.12.3
  - @igstack/app-catalog-table-sync@6.12.3

## 6.12.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.12.2
  - @igstack/app-catalog-table-sync@6.12.2

## 6.12.1

### Patch Changes

- [#336](https://github.com/lislon/app-catalog/pull/336) [`5b14d03`](https://github.com/lislon/app-catalog/commit/5b14d03be2dfcdae24784d66318858687c253778) Thanks [@lislon](https://github.com/lislon)! - Community tools open a tool's site in the same tab, and show when the site was last updated. Every card open and every click through to the site counts as a view. A health check that gets no answer from a site (a timeout or a refused connection) no longer marks it Not working; the card says the server can't reach it instead.

- Updated dependencies [[`5b14d03`](https://github.com/lislon/app-catalog/commit/5b14d03be2dfcdae24784d66318858687c253778)]:
  - @igstack/app-catalog-shared-core@6.12.1
  - @igstack/app-catalog-table-sync@6.12.1

## 6.12.0

### Minor Changes

- [#335](https://github.com/lislon/app-catalog/pull/335) [`94ade32`](https://github.com/lislon/app-catalog/commit/94ade32ef879b41d8c62f2121a41e4b35f46b2ee) Thanks [@lislon](https://github.com/lislon)! - Community tools rows show the comment count, and the date a tool was added on every sort except Recently updated. The address strip that appeared on hover is gone.

### Patch Changes

- Updated dependencies [[`94ade32`](https://github.com/lislon/app-catalog/commit/94ade32ef879b41d8c62f2121a41e4b35f46b2ee)]:
  - @igstack/app-catalog-shared-core@6.12.0
  - @igstack/app-catalog-table-sync@6.12.0

## 6.11.0

### Minor Changes

- [#334](https://github.com/lislon/app-catalog/pull/334) [`38debb3`](https://github.com/lislon/app-catalog/commit/38debb3a1e84075e52f2907d6817a7a77265a012) Thanks [@lislon](https://github.com/lislon)! - Community tools: a catalog area for colleague-built sites, with search, pins, auto screenshots, tags, review and a daily health check.

### Patch Changes

- Updated dependencies [[`38debb3`](https://github.com/lislon/app-catalog/commit/38debb3a1e84075e52f2907d6817a7a77265a012)]:
  - @igstack/app-catalog-shared-core@6.11.0
  - @igstack/app-catalog-table-sync@6.11.0

## 6.10.3

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.10.3
  - @igstack/app-catalog-table-sync@6.10.3

## 6.10.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.10.2
  - @igstack/app-catalog-table-sync@6.10.2

## 6.10.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.10.1
  - @igstack/app-catalog-table-sync@6.10.1

## 6.10.0

### Minor Changes

- [#330](https://github.com/lislon/app-catalog/pull/330) [`16d5181`](https://github.com/lislon/app-catalog/commit/16d51817a4d6cb37d4a968c21a734d9fba39c162) Thanks [@lislon](https://github.com/lislon)! - Entries carry claims: plain statements with a date, an origin, and a status (active, in review, or archived with a reason). They are stored, synced and shown on a new "Behind this card" tab (id `behind`; old `?tab=notes` links land there), which also holds visitor notes, the sources with their dates, and the AI prompt and memory. Documentation keeps only the documentation links and Background, and is hidden when an entry has neither. A "Share what you know" button at the right of the tab strip opens Behind this card and focuses its inline input ("Add a fact, a fix or a question — press Enter"), which also takes screenshots by paperclip, paste or drop; a screenshot alone is a valid note, and Send stays visible, disabled until there is something to send. Under the input, a "Comments" heading with a "How comments work" help popover, then one feed, newest first, with one entry per visitor note: a small who-and-when line above the words, a "Pending" or "Used as source" badge derived from the note and the claim made from it, the maintainer's reply under it, and claims that have no note of their own shown in their own words. Archived claims are not shown. The tab's count is the number of Pending entries. The help popover ends with a line on what happens next; a deployment can replace it via the `resourceDetailFeedbackNote` plugin slot, and can add a link to the card's own source via the new `resourceDetailCardSource` slot. The sources group is titled "Kept up to date from", with a "Last checked … · added …" line. Visitor feedback text is stripped of invisible characters before storage.

  Test-kit API changes: `AppDetailTools.feedback.isComposerOpen()` removed; `AppDetailTabId` type drops `'notes'` and adds `'behind'`; `feedback.open()` now presses "Share what you know"; `feedback.openCount()` counts the feed's Pending badges; cucumber steps "the composer is open" and "the composer is closed" replaced by "the caret is in the input", "the input is empty", and "there is nothing to send yet".

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.10.0
  - @igstack/app-catalog-table-sync@6.10.0

## 6.9.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.9.0
  - @igstack/app-catalog-table-sync@6.9.0

## 6.8.4

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.8.4
  - @igstack/app-catalog-table-sync@6.8.4

## 6.8.3

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.8.3
  - @igstack/app-catalog-table-sync@6.8.3

## 6.8.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.8.2
  - @igstack/app-catalog-table-sync@6.8.2

## 6.8.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.8.1
  - @igstack/app-catalog-table-sync@6.8.1

## 6.8.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.8.0
  - @igstack/app-catalog-table-sync@6.8.0

## 6.7.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.7.0
  - @igstack/app-catalog-table-sync@6.7.0

## 6.6.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.6.0
  - @igstack/app-catalog-table-sync@6.6.0

## 6.5.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.5.2
  - @igstack/app-catalog-table-sync@6.5.2

## 6.5.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.5.1
  - @igstack/app-catalog-table-sync@6.5.1

## 6.5.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.5.0
  - @igstack/app-catalog-table-sync@6.5.0

## 6.4.0

### Minor Changes

- [#313](https://github.com/lislon/app-catalog/pull/313) [`3cfb822`](https://github.com/lislon/app-catalog/commit/3cfb822844c4b9bc750d284ef4d51edd62502330) Thanks [@lislon](https://github.com/lislon)! - Let anyone browsing an entry request a correction from the entry itself — free text,
  optional images — and see what happened to what they asked.

  The detail card gains a notes tab listing what was asked and what was applied. The author
  may edit their wording for an hour and withdraw it until someone has reviewed it, both
  enforced server-side: the control disappearing is a courtesy, a request arriving a second
  late is still refused.

  `DbComment` becomes `DbFeedback` plus `DbFeedbackAttachment`, migrating existing rows and
  preserving their ids, review status and replies. Visitor identity moves out of the
  comments module and becomes a shared actor, so the same pseudonym can serve anything else
  that needs one.

  Attachments are deliberately not assets: that table's name is unique and holds published
  artwork, so a passing visitor's upload has no business sharing its namespace. Every upload
  is decoded and re-encoded before storage, which is what drops EXIF, trailing data and
  anything polyglot — and decoding is also the format check, so a text file announcing
  itself as an image is refused and a valid SVG carrying a script is rasterised with no
  script surviving. An image is claimed on submit by its uploader only, and anything never
  submitted is swept.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.4.0
  - @igstack/app-catalog-table-sync@6.4.0

## 6.3.0

### Minor Changes

- [#305](https://github.com/lislon/app-catalog/pull/305) [`ff1b865`](https://github.com/lislon/app-catalog/commit/ff1b865ee95f29d19f5678074ca32c13381b5b16) Thanks [@lislon](https://github.com/lislon)! - Show what came of a comment. A comment was a write-only channel: someone took
  the trouble to correct an entry, the correction was folded in, and nothing on the
  page ever said so -- which is a poor argument for anyone to leave the next one.

  A comment can now carry a status and one short reply from the maintainers.
  `Applied -- thank you!` means the comment improved the entry; `Seen` means it was
  read and the entry stayed as it was; an unreviewed comment shows nothing at all.
  A one-line legend explains both, and appears only once some comment on that entry
  carries a label.

  Both are read-only in the UI and have no control to set them -- they are written
  out of band by review tooling, so this adds no moderation surface and no auth.

- [#305](https://github.com/lislon/app-catalog/pull/305) [`ff1b865`](https://github.com/lislon/app-catalog/commit/ff1b865ee95f29d19f5678074ca32c13381b5b16) Thanks [@lislon](https://github.com/lislon)! - Add an optional `background` field to a catalog entry, rendered as its own
  section low on the detail card.

  Some of what people contribute about an app is history, not instructions: when
  it was built, why, and who it was built for. There was nowhere to put it.
  `description` has to stay plain instructions for a new user, and the agent-facing
  fields are not shown to people, so that context either bloated the description or
  was dropped.

  The section renders only when the field is set, sits after the primary content,
  and is styled quieter than the description -- it is context for a reader who
  wants it, not something anyone needs in order to use the app. Deprecation and
  replacement stay in `deprecated`; this field is history only.

### Patch Changes

- [#306](https://github.com/lislon/app-catalog/pull/306) [`bc8ebc0`](https://github.com/lislon/app-catalog/commit/bc8ebc0d927306a363791ec55bfa2d5cb52ef79b) Thanks [@lislon](https://github.com/lislon)! - Decide an asset's content type from its filename extension rather than from the
  `mimeType` column.

  That column held whatever the image library detected at upload time, and a wrong
  value was permanent: behind an `X-Content-Type-Options: nosniff` proxy a browser
  refuses to render an unrecognised type in an `<img>`, so an icon silently
  degraded to its placeholder with nothing in the logs. One such value (`image/svg`
  for an SVG) was mapped away earlier; the open-ended `image/${format}` fallback
  that produced it could still mint `image/<anything>` for the next unmapped
  format, so it is gone — an unrecognised file is now `application/octet-stream`.

  Also in this change:
  - Icon and screenshot routes derive the served type the same way, so a row
    already stored with a bad type renders correctly without a re-sync.
  - Asset and screenshot URLs may carry the file extension (`/<id>.png`), which
    gives a browser, a cache and "save image as" the real type; the extension-less
    form keeps working.
  - Uploads record the type from the uploaded filename instead of a client-supplied
    header, and the asset upload route reads the filename from `originalname`
    (`filename` is unset under in-memory storage, so no extension reached the
    derivation at all).

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.3.0
  - @igstack/app-catalog-table-sync@6.3.0

## 6.2.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.2.2
  - @igstack/app-catalog-table-sync@6.2.2

## 6.2.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.2.1
  - @igstack/app-catalog-table-sync@6.2.1

## 6.2.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.2.0
  - @igstack/app-catalog-table-sync@6.2.0

## 6.1.6

### Patch Changes

- [#286](https://github.com/lislon/app-catalog/pull/286) [`f47da70`](https://github.com/lislon/app-catalog/commit/f47da707ea28b93a0e4c5e39102e84af13d69065) Thanks [@lislon](https://github.com/lislon)! - Drop the unused `@better-auth/prisma-adapter` dependency

  `backend-core` imports `prismaAdapter` from `better-auth/adapters/prisma`, which
  better-auth serves out of its own hard dependency on the adapter -- the direct
  declaration here was never imported by anything. It was not harmless: a consumer
  resolving it independently of better-auth's exact pin gets a second physical copy of
  the adapter in the image, on a version whose peer range disagrees with the one
  better-auth installed, which is where the unmet-peer warning on every install was
  coming from.

- [#287](https://github.com/lislon/app-catalog/pull/287) [`ee9f506`](https://github.com/lislon/app-catalog/commit/ee9f5067e350a0a35507fb982c5574f24b8c669f) Thanks [@lislon](https://github.com/lislon)! - Derive the sign-in provider list from the providers better-auth actually resolved

  `getProviders` read the static `betterAuthOptions`, so it listed every configured
  provider whether or not the server could serve it. Since better-auth 1.7 the
  generic OAuth plugin resolves OIDC discovery once, in its `init`, and silently
  skips a provider whose discovery document failed to load — for the whole life of
  that process, with no retry. The sign-in page kept offering the button and the
  click answered `404 Provider not found`, which reads as a frontend bug and, with
  more than one replica, only on some of them.

  It now reads `auth.$context`, which holds both built-in social providers and the
  generic ones that survived discovery. A provider the server cannot serve is no
  longer offered.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.6
  - @igstack/app-catalog-table-sync@6.1.6

## 6.1.5

### Patch Changes

- [#283](https://github.com/lislon/app-catalog/pull/283) [`8c19cd1`](https://github.com/lislon/app-catalog/commit/8c19cd1f11eb1da3ccd07318e321c2e4ced2f509) Thanks [@lislon](https://github.com/lislon)! - Move to better-auth 1.7 and drop the version cap

  1.7 rebuilt the generic OAuth plugin on top of the social-provider path, so the
  `genericOAuthClient()` client plugin no longer exists -- and is no longer needed.
  It was a type-only shim with no runtime behaviour, and the sign-in call for a
  generic provider is now the same `signIn.social({ provider })` the built-in
  providers use. Removing it lifts the `better-auth: '>=1.4.18 <1.7.0'` cap that
  was pinning consumers a whole minor behind, along with the unmet-peer warnings
  that `@better-auth/prisma-adapter` printed on every install.

  Two notes for anyone upgrading a deployment:
  - The OAuth callback route moved from `/api/auth/oauth2/callback/:providerId` to
    `/api/auth/callback/:providerId`, so the redirect URI registered with the
    identity provider has to be updated.
  - PKCE now defaults to on, and `issuer` / `requireIssuerValidation` are gone from
    the generic OAuth config -- issuer validation is automatic.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.5
  - @igstack/app-catalog-table-sync@6.1.5

## 6.1.4

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.4
  - @igstack/app-catalog-table-sync@6.1.4

## 6.1.3

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.3
  - @igstack/app-catalog-table-sync@6.1.3

## 6.1.2

### Patch Changes

- [#269](https://github.com/lislon/app-catalog/pull/269) [`ad5aa81`](https://github.com/lislon/app-catalog/commit/ad5aa811599919bb0b679affe87e5d35c338fb5d) Thanks [@lislon](https://github.com/lislon)! - Icon and asset uploads now run on multer 2.x; the 1.x line was deprecated upstream over unpatched vulnerabilities.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.2
  - @igstack/app-catalog-table-sync@6.1.2

## 6.1.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.1
  - @igstack/app-catalog-table-sync@6.1.1

## 6.1.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.1.0
  - @igstack/app-catalog-table-sync@6.1.0

## 6.0.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@6.0.0
  - @igstack/app-catalog-table-sync@6.0.0

## 5.0.2

### Patch Changes

- Updated dependencies [[`b880a30`](https://github.com/lislon/app-catalog/commit/b880a303b0f593062e87184856e7589c8a2978d1), [`09c014d`](https://github.com/lislon/app-catalog/commit/09c014d88a7f77afe6e9d0a5d776351e7552295c)]:
  - @igstack/app-catalog-shared-core@5.0.2
  - @igstack/app-catalog-table-sync@5.0.2

## 5.0.1

### Patch Changes

- [#237](https://github.com/lislon/app-catalog/pull/237) [`4eb0a32`](https://github.com/lislon/app-catalog/commit/4eb0a3220f482edce93675cce156eac81ab0f7c1) Thanks [@lislon](https://github.com/lislon)! - A tRPC request that fails because of the caller (unknown procedure path, bad input, no session) is now logged as one plain `info` line on stdout. Only server-side failures (5xx) keep the `[tRPC Error]` record with a stack on stderr, so a probe at a guessed URL no longer shows up in log collectors as an error. The path and message in that line are JSON-escaped, so a caller cannot split or forge a record with a newline.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@5.0.1
  - @igstack/app-catalog-table-sync@5.0.1

## 5.0.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@5.0.0
  - @igstack/app-catalog-table-sync@5.0.0

## 4.0.0

### Minor Changes

- [#212](https://github.com/lislon/app-catalog/pull/212) [`eaa0d66`](https://github.com/lislon/app-catalog/commit/eaa0d66a3366ba3e35fcf841f82726154b943fce) Thanks [@lislon](https://github.com/lislon)! - Quick Jump: paste an id on a resource card and open the matching page

  A resource can now carry deep links that take an identifier. Each entry names
  the identifier in human words, the link title, and a url template with at most
  two placeholders — `{{baseHost}}` (the resource's own `appUrl`, trailing slash
  trimmed) and `{{value}}` (the typed id, url-encoded exactly once):

  ```ts
  quickJumps: [
    {
      identity: 'Case Id',
      title: 'View case',
      url: '{{baseHost}}/case/{{value}}',
    },
    {
      identity: 'Case Id',
      title: 'Audit log',
      url: '{{baseHost}}/audit?case={{value}}',
    },
  ]
  ```

  The detail panel groups them by `identity` — one column per identifier, in the
  order the data declares, with one input above its jumps. A jump is a dead,
  dashed placeholder until its input has a value, then becomes a real link that
  opens in a new tab; Enter in the input opens the column's first jump. A jump
  whose template needs a host on a resource that has no `appUrl` is dropped
  rather than rendered broken.

  Two per-user display choices live in `localStorage` (`ac:quickjump:<slug>`), so
  they cost no table and no authenticated route: which identifiers to show —
  picked in a **Configure (shown/total)** popover, defaulting to the first one —
  and whether to pin the section to the top of the card.

  `identity` is the label itself, so there is no dictionary to register: naming
  the same identifier on two resources is what links them, and the input's
  autofill key is derived from it, so the browser offers ids you typed elsewhere.

  Resources without `quickJumps` render exactly as before. `#143`

- [#219](https://github.com/lislon/app-catalog/pull/219) [`596b73a`](https://github.com/lislon/app-catalog/commit/596b73a7b9b4f71943ecf2431ac97e7092bb6f62) Thanks [@lislon](https://github.com/lislon)! - Source pulse: a per-source mark for how volatile a source is and whether its reading is current

  Each source in an entry's Sources list can now carry its own check schedule, and
  the detail panel draws it. `SourceReference` accepts a `schedule` on sync —
  `lastCheckedAt`, `nextCheckAfter`, `lastContentChangeAt`, `checkIntervalHours`
  and a newest-first `changeHistory` of `{ date, changed }` — persisted on five new
  nullable `SourceReference` columns (migration `20260919000000_add_source_schedule`).

  On read the serializer derives a display-ready `pulse` from it, the same way
  `freshness` is derived for the entry as a whole, so the UI stays a dumb renderer:

  ```ts
  { state: 'ok' | 'due' | 'stale' | 'never',
    intervalHours, cadence: 'hourly' | 'daily' | 'weekly' | 'monthly' | 'quarterly',
    lastCheckedAt, dueAt, lastContentChangeAt, contentChangeIsLowerBound, checks }
  ```

  `state` shares its grace period with the entry-level `isStale`, so a source can
  never disagree with its own entry about being stale. `contentChangeIsLowerBound`
  is the honest case: `changeHistory` is capped, so once the last observed change
  ages out all we know is "older than this" — rendered as "over N ago", never as a
  date.

  The mark itself is one inline SVG, and it keeps its two channels separate:
  **shape carries volatility** (ticks on a real 90-day axis — tall for a check that
  found a change, short for one that did not, so a burst of churn looks like a
  burst) and **colour carries freshness**. Colour never carries it alone — the
  freshness circle also goes hollow → filled → filled-with-ring, and the tooltip
  prints the words. The four status hexes are deliberately not themed.

  At rest only the circle is drawn, inside a fixed-width slot, so a list of sources
  reads as a quiet column and hovering cannot reflow the row. Hover or keyboard
  focus fades the track in and opens a tooltip that doubles as the legend: every
  row is prefixed by the very glyph it explains (cadence, last change, last check,
  next check / was due). Sources the producer has never scheduled carry no
  `pulse` and simply get no mark, so entries sync'd from bare URLs look exactly as
  before. `#151`

### Patch Changes

- Updated dependencies [[`cbec2c5`](https://github.com/lislon/app-catalog/commit/cbec2c5b04ffddbcad3a0e50eef7161044313405)]:
  - @igstack/app-catalog-shared-core@4.0.0
  - @igstack/app-catalog-table-sync@4.0.0

## 3.0.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@3.0.0
  - @igstack/app-catalog-table-sync@3.0.0

## 2.0.4

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.4
  - @igstack/app-catalog-table-sync@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.3
  - @igstack/app-catalog-table-sync@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.2
  - @igstack/app-catalog-table-sync@2.0.2

## 2.0.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.1
  - @igstack/app-catalog-table-sync@2.0.1

## 2.0.0

### Minor Changes

- [#191](https://github.com/lislon/app-catalog/pull/191) [`98e6cc7`](https://github.com/lislon/app-catalog/commit/98e6cc77ef262847891982b4afbd74e23f4ef038) Thanks [@lislon](https://github.com/lislon)! - Add comments to the app detail view, so users can leave feedback on an app without leaving the catalog.

  The catalog is browsable without logging in, so a comment is not tied to an account. The server issues an opaque token in an httpOnly cookie and stores its hash, which gives each browser a stable pseudonym ("Curious Ferret") and lets an author edit or delete their own comment for the first hour. The window is enforced on the server; the client only hides the controls.

  Adds one table, `DbComment`. The alias is stored on the row rather than derived at render time, so widening the wordlist later cannot rename everybody's history.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.0
  - @igstack/app-catalog-table-sync@2.0.0

## 1.0.1

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@1.0.1
  - @igstack/app-catalog-table-sync@1.0.1

## 1.0.0

### Patch Changes

- Updated dependencies [[`a7b251e`](https://github.com/lislon/app-catalog/commit/a7b251e83d8f297f1a3746ae69d5170720d00a83)]:
  - @igstack/app-catalog-shared-core@1.0.0
  - @igstack/app-catalog-table-sync@1.0.0

## 0.18.6

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.6
  - @igstack/app-catalog-table-sync@0.18.6

## 0.18.5

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.5
  - @igstack/app-catalog-table-sync@0.18.5

## 0.18.4

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.4
  - @igstack/app-catalog-table-sync@0.18.4

## 0.18.3

### Patch Changes

- [#159](https://github.com/lislon/app-catalog/pull/159) [`886aaab`](https://github.com/lislon/app-catalog/commit/886aaab0c0a420e2f11e34159f0021b9c750de78) Thanks [@lislon](https://github.com/lislon)! - Fix catalogAddedAt backfill: use executeRaw instead of updateMany to reliably update createdAt (Prisma client engine may silently omit @default(now()) fields from updateMany)

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.3
  - @igstack/app-catalog-table-sync@0.18.3

## 0.18.2

### Patch Changes

- [#156](https://github.com/lislon/app-catalog/pull/156) [`f99a9cd`](https://github.com/lislon/app-catalog/commit/f99a9cd24e33176b36f167ebdcdf0665b45e66f7) Thanks [@lislon](https://github.com/lislon)! - Fix catalogAddedAt backfill: add explicit updateMany loop after sync to set DB createdAt from static catalogAddedAt values

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.2
  - @igstack/app-catalog-table-sync@0.18.2

## 0.18.1

### Patch Changes

- [#153](https://github.com/lislon/app-catalog/pull/153) [`0696c36`](https://github.com/lislon/app-catalog/commit/0696c36179592134e87ba98ab9890b2a307c1f76) Thanks [@lislon](https://github.com/lislon)! - Add catalogAddedAt field to Resource type and wire it to DB createdAt in sync

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.1
  - @igstack/app-catalog-table-sync@0.18.1

## 0.18.0

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.18.0
  - @igstack/app-catalog-table-sync@0.18.0

## 0.4.0-alpha-20260819143830

### Patch Changes

- [#138](https://github.com/lislon/app-catalog/pull/138) [`e716071`](https://github.com/lislon/app-catalog/commit/e71607116650683285735e47b8b547814102b43d) Thanks [@lislon](https://github.com/lislon)! - Revalidate icon, asset and screenshot binaries instead of caching them for a day

  These URLs are keyed by row id or by name, and `upsertAsset` replaces content in
  place rather than inserting a new row — so the bytes behind a given URL can
  change. With `Cache-Control: public, max-age=86400` a browser that had already
  loaded an icon kept serving the old artwork from its disk cache for up to 24
  hours after the replacement shipped, which reads as "the deploy did not work".

  The three binary routes now send an `ETag` derived from the stored checksum (plus
  the resize parameter, where one applies) together with
  `Cache-Control: public, max-age=0, must-revalidate`, and answer a matching
  `If-None-Match` with `304` before doing any image work. Unchanged content still
  costs a single conditional request with no body, and a replacement is visible on
  the next request.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260819143830
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260819143830

## 0.4.0-alpha-20260818210825

### Patch Changes

- [#137](https://github.com/lislon/app-catalog/pull/137) [`e5cf160`](https://github.com/lislon/app-catalog/commit/e5cf1607bc698e8db5abf30adc72343523e2831f) Thanks [@lislon](https://github.com/lislon)! - Fix `upsertAsset` silently discarding new binary content when an asset row with the same name already exists. Previously, only `mimeType` was ever patched on an existing row — replacing an icon or screenshot file on disk (same app slug, same derived asset name) had no effect on future syncs, no matter how many times the app redeployed. Now the stored `checksum` is compared against the freshly computed one; on a mismatch the whole row (`content`, `checksum`, `fileSize`, `width`, `height`, `mimeType`) is rewritten together.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260818210825
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260818210825

## 0.4.0-alpha-20260818041444

### Patch Changes

- [#136](https://github.com/lislon/app-catalog/pull/136) [`554e85b`](https://github.com/lislon/app-catalog/commit/554e85bc298b74a4c2cfee70bde7ec5142c94c9b) Thanks [@lislon](https://github.com/lislon)! - Cap the `better-auth` dependency below 1.7.0

  1.7.0 dropped the `genericOAuthClient` export from `better-auth/client/plugins`, which
  `modules/auth/authClient.ts` imports. The dependency was declared as `^1.4.18`, and that
  caret range ships in the published packages — so any consumer that installs without a
  lockfile resolves 1.7.0 and its bundler fails the build on the missing export
  (`"genericOAuthClient" is not exported by better-auth/dist/client/plugins/index.mjs`).

  The range is now `>=1.4.18 <1.7.0`, which keeps patch and minor updates flowing while
  excluding the breaking release. Raise the cap when `authClient` migrates to the 1.7
  entry point.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260818041444
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260818041444

## 0.4.0-alpha-20260817192135

### Patch Changes

- [#135](https://github.com/lislon/app-catalog/pull/135) [`3f60ebc`](https://github.com/lislon/app-catalog/commit/3f60ebcfbc1820e1bf80298a7956fe6c432ca274) Thanks [@lislon](https://github.com/lislon)! - Follow-ups to the schema-isolation fix, from code review:
  - The admin chat tools listed tables and columns from a hardcoded `public` while the
    SQL they go on to run resolves through `search_path`. They now describe
    `current_schema()`, so an isolated deployment is no longer told about tables it
    cannot see.
  - `verifyDbSchema()` compared the configured schema to `current_schema()` as raw
    strings. Postgres truncates identifiers to 63 bytes, so a long schema name failed
    the check on a deployment that was in fact correctly isolated. It now compares the
    name Postgres kept.
  - `verifyDbSchema()` armed only on the `DB_SCHEMA` environment variable, so a
    deployment isolated through config alone was never checked. It now arms on the
    resolved schema, which is the same value that feeds the pool's `search_path`.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260817192135
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260817192135

## 0.4.0-alpha-20260817183828

### Patch Changes

- [#133](https://github.com/lislon/app-catalog/pull/133) [`a93e66f`](https://github.com/lislon/app-catalog/commit/a93e66f7cc0c46ac2edc29b0d581b8f43668bb53) Thanks [@lislon](https://github.com/lislon)! - Route Prisma's own queries to the preview-env schema

  A `search_path` on the pool was necessary but not sufficient: Prisma 7 driver
  adapters qualify every table name with the schema the adapter reports, so a
  client built as `new PrismaPg(pool)` emits `"public"."DbResource"` no matter what
  the pool's `current_schema()` resolves to. Every schema-isolated deployment
  therefore kept reading — and re-syncing over — the shared `public` catalog, while
  its own schema sat migrated and empty.

  Core connections now go through a single `createCorePrismaClient` factory that
  applies both halves (pool `search_path` + adapter `schema`), so a call site can
  no longer opt out by accident; the AI-tools client, which had neither, is fixed
  by the same change. `connect()` additionally logs the schema Prisma resolved and,
  when `DB_SCHEMA` is set, fails fast if the database resolved `current_schema()`
  to something else — Postgres silently skips a missing `search_path` entry and
  falls through to `public`, which is exactly the corruption worth crashing on.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260817183828
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260817183828

## 0.4.0-alpha-20260814233321

### Patch Changes

- [#132](https://github.com/lislon/app-catalog/pull/132) [`0b1eefe`](https://github.com/lislon/app-catalog/commit/0b1eefe32dd6b9d0d6a995120c3f26ace4e28ebe) Thanks [@lislon](https://github.com/lislon)! - Pin the `ai` and `@ai-sdk/*` dependencies to exact versions, and drop `ai` and
  `@ai-sdk/react` from `frontend-core`, where neither was imported.

  Those packages publish several times a day and hard-pin each other exactly, so a
  caret range resolved to a release that could be minutes old — faster than npm's
  registry metadata becomes consistent. Fresh installs failed intermittently with
  `ERR_PNPM_NO_MATCHING_VERSION` on a transitive `@ai-sdk` package that was in fact
  published. Exact versions in the published `dependencies` make the resolution
  deterministic for consumers too, which a root `overrides` block cannot do.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260814233321
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260814233321

## 0.4.0-alpha-20260814035133

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260814035133
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260814035133

## 0.4.0-alpha-20260813154215

### Patch Changes

- [#130](https://github.com/lislon/app-catalog/pull/130) [`2f1ea8a`](https://github.com/lislon/app-catalog/commit/2f1ea8a375f82d8ea39fbbb1df30c7d57b7d2a07) Thanks [@lislon](https://github.com/lislon)! - Let `DB_SCHEMA` outrank a schema baked into the app config

  A deployment knows it is a schema-isolated preview; the config server does not,
  and a config naming `public` would pin the pool straight back to the shared
  tables the preview was meant to be isolated from.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260813154215
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260813154215

## 0.4.0-alpha-20260813153122

### Patch Changes

- [#129](https://github.com/lislon/app-catalog/pull/129) [`5e5ecb0`](https://github.com/lislon/app-catalog/commit/5e5ecb03dd295bcecb141405acd55064729fb2e3) Thanks [@lislon](https://github.com/lislon)! - Apply the preview-env schema to the pool the app actually uses

  `DB_SCHEMA` was only honoured by `getDbClient()`, but the middleware builds its
  own pool and calls `setDbClient()` with it — so the schema was dropped and every
  schema-isolated deployment silently read the shared `public` tables. A preview
  env whose schema had been migrated ahead of `public` then failed its startup
  catalog sync with "the column does not exist in the current database".

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260813153122
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260813153122

## 0.4.0-alpha-20260813065159

### Minor Changes

- [#128](https://github.com/lislon/app-catalog/pull/128) [`8924f5d`](https://github.com/lislon/app-catalog/commit/8924f5d032da40d40191ee35da9e09a9c6f1c032) Thanks [@lislon](https://github.com/lislon)! - Show when a catalog entry's content last actually changed, not when it was last
  checked. The freshness scan re-reads a source on a backoff schedule and records
  `lastCheckedAt` every time, whether or not anything changed — so an entry whose
  data had been identical for months still advertised "Updated 22 hours ago".

  Resources now carry `lastContentChangeAt` alongside `lastCheckedAt` (new nullable
  `DbResource` column, plumbed through `syncAppCatalog` and the app-catalog service
  into the `Freshness` payload). The detail panel's "Updated" line and the launcher's
  "New this week" section read the content-change date, falling back to the check
  date for entries recorded before the field existed; the tooltip exposes both dates.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260813065159
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260813065159

## 0.4.0-alpha-20260813024744

### Patch Changes

- [#70](https://github.com/lislon/app-catalog/pull/70) [`7aeae6b`](https://github.com/lislon/app-catalog/commit/7aeae6b4e04879e5d97cf075de86bff15525ec34) Thanks [@lislon](https://github.com/lislon)! - Serve SVG assets as `image/svg+xml`. `sharp` reports `format === 'svg'`, but
  `formatToMime` had no `svg` key, so `parseAssetMeta()` fell through to the
  `image/${format}` fallback and produced the invalid `image/svg`. Behind a
  `X-Content-Type-Options: nosniff` proxy, browsers refuse to render such a
  response in an `<img>`, so SVG icons silently fell back to placeholder UI.

  `upsertAsset()` now also rewrites the stored `mimeType` when it no longer matches
  the freshly-derived one. It reuses an existing row by name to avoid duplicating
  the binary, and previously returned early without touching the metadata — so rows
  written by the old derivation could never be corrected, not even by a re-sync.
  The rewrite is idempotent and repairs stale rows on the next sync.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260813024744
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260813024744

## 0.4.0-alpha-20260812171537

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260812171537
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260812171537

## 0.4.0-alpha-20260812005550

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260812005550
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260812005550

## 0.4.0-alpha-20260812004355

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260812004355
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260812004355

## 0.4.0-alpha-20260811223520

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811223520
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811223520

## 0.4.0-alpha-20260811221253

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811221253
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811221253

## 0.4.0-alpha-20260811214151

### Patch Changes

- [#115](https://github.com/lislon/app-catalog/pull/115) [`b2ae724`](https://github.com/lislon/app-catalog/commit/b2ae724183be12cd267b6d834707e963225c60e3) Thanks [@lislon](https://github.com/lislon)! - UI improvements batch: clear search, Added date, two-step access badges, MCP export
  - Clear (×) button in search input when text is present
  - "Added N ago" date shown before Sources in app detail cards (backend: expose createdAt)
  - Step 1 / Step 2 badges for two-step access apps (postApprovalInstructions + requestPrompt)
  - Export getResourcesFromPrisma from backend-core public API (for MCP server)

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811214151
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811214151

## 0.4.0-alpha-20260811213256

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811213256
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811213256

## 0.4.0-alpha-20260811212059

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811212059
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811212059

## 0.4.0-alpha-20260811181653

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811181653
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811181653

## 0.4.0-alpha-20260811154702

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811154702
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811154702

## 0.4.0-alpha-20260811152919

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811152919
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811152919

## 0.4.0-alpha-20260811142024

### Patch Changes

- [#103](https://github.com/lislon/app-catalog/pull/103) [`c8cc18b`](https://github.com/lislon/app-catalog/commit/c8cc18b92fb3ac921a892fadad0a384e63fc57bc) Thanks [@lislon](https://github.com/lislon)! - UI improvements: search highlight, Added date, clear search button, close card button
  - Highlight matched query text in search result app names and subresource names
  - Show "Added N ago" date before Sources in app detail cards (backend: expose createdAt)
  - Clear (×) button in search input when text is present
  - Close (×) button on app card dialog

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811142024
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811142024

## 0.4.0-alpha-20260811053337

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811053337
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811053337

## 0.4.0-alpha-20260811052504

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811052504
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811052504

## 0.4.0-alpha-20260811051931

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811051931
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811051931

## 0.4.0-alpha-20260811020745

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260811020745
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260811020745

## 0.4.0-alpha-20260810232952

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260810232952
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260810232952

## 0.4.0-alpha-20260810225555

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260810225555
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260810225555

## 0.4.0-alpha-20260810213549

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260810213549
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260810213549

## 0.4.0-alpha-20260810153641

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260810153641
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260810153641

## 0.4.0-alpha-20260808192944

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260808192944
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260808192944

## 0.4.0-alpha-20260807223013

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807223013
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807223013

## 0.4.0-alpha-20260807203854

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807203854
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807203854

## 0.4.0-alpha-20260807174540

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807174540
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807174540

## 0.4.0-alpha-20260807164058

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807164058
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807164058

## 0.4.0-alpha-20260807053627

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807053627
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807053627

## 0.4.0-alpha-20260807050147

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807050147
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807050147

## 0.4.0-alpha-20260807041139

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807041139
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807041139

## 0.4.0-alpha-20260807033203

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807033203
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807033203

## 0.4.0-alpha-20260807030804

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807030804
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807030804

## 0.4.0-alpha-20260807022842

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807022842
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807022842

## 0.4.0-alpha-20260807003952

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260807003952
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260807003952

## 0.4.0-alpha-20260806002918

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260806002918
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260806002918

## 0.4.0-alpha-20260806002251

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260806002251
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260806002251

## 0.4.0-alpha-20260805180712

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260805180712
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260805180712

## 0.4.0-alpha-20260805143647

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260805143647
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260805143647

## 0.4.0-alpha-20260804214537

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260804214537
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260804214537

## 0.4.0-alpha-20260804172958

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260804172958
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260804172958

## 0.4.0-alpha-20260804161437

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260804161437
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260804161437

## 0.4.0-alpha-20260731185816

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260731185816
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260731185816

## 0.4.0-alpha-20260730182101

### Minor Changes

- [#47](https://github.com/lislon/app-catalog/pull/47) [`7c22d5d`](https://github.com/lislon/app-catalog/commit/7c22d5d7fddb2fb6f3d288397d92a889c888ea81) Thanks [@lislon](https://github.com/lislon)! - Backend-computed freshness on the app detail view. Each resource now carries a
  `freshness: { lastCheckedAt, isStale }` (derived server-side from the source
  scan's last-checked/next-check dates); the detail view renders a muted
  "Last checked …" line after Sources, with a subtle "· may be out of date" note
  when the entry is stale. The frontend does no date math.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260730182101
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260730182101

## 0.4.0-alpha-20260730170821

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260730170821
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260730170821

## 0.4.0-alpha-20260729145918

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260729145918
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260729145918

## 0.4.0-alpha-20260729145014

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260729145014
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260729145014

## 0.4.0-alpha-20260729112817

### Minor Changes

- [#37](https://github.com/lislon/app-catalog/pull/37) [`b966cfc`](https://github.com/lislon/app-catalog/commit/b966cfccd3dc2ec8a9e76afe10c0ff6d31c70485) Thanks [@lislon](https://github.com/lislon)! - Service Desks view: show an optional description as muted subtext under each
  service desk's name. Adds an optional `description` field to the service
  approval-method config (`ServiceConfig.description`); the Service Desks table
  renders it beneath the name when present.

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260729112817
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260729112817

## 0.4.0-alpha-20260728193854

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260728193854
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260728193854

## 0.4.0-alpha-20260728181436

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260728181436
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260728181436

## 0.4.0-alpha-20260728153301

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260728153301
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260728153301

## 0.4.0-alpha-20260728040254

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260728040254
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260728040254

## 0.4.0-alpha-20260727205627

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260727205627
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260727205627

## 0.4.0-alpha-20260727202703

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260727202703
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260727202703

## 0.4.0-alpha-20260727200037

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260727200037
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260727200037

## 0.4.0-alpha-20260727044221

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260727044221
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260727044221

## 0.4.0-alpha-20260726003135

### Patch Changes

- [#14](https://github.com/lislon/app-catalog/pull/14) [`e217812`](https://github.com/lislon/app-catalog/commit/e217812b08b70a1e3397e433477e28347359d77a) Thanks [@lislon](https://github.com/lislon)! - Surface git SHA + commit URL in version info; footer FE line now shows the frontend-core version, its git SHA (linked to the commit), and the build pipeline id together instead of the pipeline id overwriting the version.

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260726003135
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260726003135

## 0.4.0-alpha-20260725214358

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260725214358
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260725214358

## 0.4.0-alpha-20260725185223

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.4.0-alpha-20260725185223
  - @igstack/app-catalog-table-sync@0.4.0-alpha-20260725185223

## 0.3.1-alpha-20260724220657

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260724220657
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260724220657

## 0.3.1-alpha-20260724205941

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260724205941
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260724205941

## 0.3.1-alpha-20260724172703

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260724172703
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260724172703

## 0.3.1-alpha-20260406011911

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260406011911
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260406011911

## 0.3.1-alpha-20260405015231

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260405015231
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260405015231

## 0.3.1-alpha-20260404005709

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260404005709
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260404005709

## 0.3.1-alpha-20260403020019

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260403020019
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260403020019

## 0.3.1-alpha-20260401160844

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260401160844
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260401160844

## 0.3.1-alpha-20260401160050

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260401160050
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260401160050

## 0.3.1-alpha-20260401002820

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260401002820
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260401002820

## 0.3.1-alpha-20260329185327

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260329185327
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260329185327

## 0.3.1-alpha-20260328160000

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260328160000
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260328160000

## 0.3.1-alpha-20260328155123

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260328155123
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260328155123

## 0.3.1-alpha-20260328001855

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260328001855
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260328001855

## 0.3.1-alpha-20260327223036

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260327223036
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260327223036

## 0.3.1-alpha-20260327034128

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260327034128
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260327034128

## 0.3.1-alpha-20260320140750

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260320140750
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260320140750

## 0.3.1-alpha-20260317225951

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260317225951
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260317225951

## 0.3.1-alpha-20260317200702

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260317200702
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260317200702

## 0.3.1-alpha-20260317183841

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260317183841
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260317183841

## 0.3.1-alpha-20260317175519

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260317175519
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260317175519

## 0.3.1-alpha-20260308004653

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260308004653
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260308004653

## 0.3.1-alpha-20260306003829

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260306003829
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260306003829

## 0.3.1-alpha-20260305175850

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.1-alpha-20260305175850
  - @igstack/app-catalog-table-sync@0.3.1-alpha-20260305175850

## 0.3.0

### Minor Changes

- Remove admin functionality and fix Prisma type leaks from tRPC

  **Backend changes:**
  - Removed admin chat handler and database tools
  - Removed approval method management (router and sync)
  - Removed app catalog admin router and backup/restore endpoints
  - Removed icon and screenshot tRPC routers (leaked Prisma types)
  - TRPCRouter now only contains auth and appCatalog queries (plain types only)
  - REST controllers remain for icons and screenshots

  **Frontend changes:**
  - Removed all admin routes and UI (admin chat, approval methods, app catalog admin)
  - Removed icon management UI components
  - Screenshots continue using REST endpoints (/api/screenshots/:id)

  **Prisma 7 adapter:**
  - Added @prisma/adapter-pg and @types/pg to catalog
  - Rely on transitive pg dependency from adapter-pg

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.3.0
  - @igstack/app-catalog-table-sync@0.3.0

## 0.2.1

### Patch Changes

- Fix Prisma 7 adapter dependencies: add @prisma/adapter-pg, @types/pg to catalog, rely on transitive pg dependency

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.2.1
  - @igstack/app-catalog-table-sync@0.2.1

## 0.2.0

### Minor Changes

- Add Prisma 7 adapter support with binary-free PostgreSQL driver
  - Add @prisma/adapter-pg and pg driver dependencies
  - Update database client initialization to use PrismaPg adapter
  - Remove Prisma binary engine requirements
  - Improve deployment footprint with smaller bundle size

### Patch Changes

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.2.0
  - @igstack/app-catalog-table-sync@0.2.0

## 0.1.1-alpha-20260304050203

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260304050203
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260304050203

## 0.1.1-alpha-20260303225217

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303225217
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303225217

## 0.1.1-alpha-20260303220950

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303220950
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303220950

## 0.1.1-alpha-20260303213545

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303213545
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303213545

## 0.1.1-alpha-20260303212813

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303212813
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303212813

## 0.1.1-alpha-20260303183112

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303183112
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303183112

## 0.1.1-alpha-20260303150843

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260303150843
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260303150843

## 0.1.1-alpha-20260302172844

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302172844
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302172844

## 0.1.1-alpha-20260302052404

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302052404
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302052404

## 0.1.1-alpha-20260302045338

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302045338
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302045338

## 0.1.1-alpha-20260302043803

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302043803
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302043803

## 0.1.1-alpha-20260302040925

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302040925
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302040925

## 0.1.1-alpha-20260302025010

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260302025010
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260302025010

## 0.1.1-alpha-20260228223319

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.1.1-alpha-20260228223319
  - @igstack/app-catalog-table-sync@0.1.1-alpha-20260228223319

## 2.0.1-alpha-20260224192214

### Patch Changes

- Snapshot release from alpha branch

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.1-alpha-20260224192214
  - @igstack/app-catalog-table-sync@2.0.1-alpha-20260224192214

## 2.0.1-alpha-20260224152429

### Patch Changes

- Changed readme

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.1-alpha-20260224152429
  - @igstack/app-catalog-table-sync@2.0.1-alpha-20260224152429

## 2.0.1-alpha-20260224145405

### Patch Changes

- Alpha snapshot release

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@2.0.1-alpha-20260224145405
  - @igstack/app-catalog-table-sync@2.0.1-alpha-20260224145405

## 0.0.0-alpha-20260224145132

### Patch Changes

- Alpha snapshot release

- Updated dependencies []:
  - @igstack/app-catalog-shared-core@0.0.0-alpha-20260224145132
  - @igstack/app-catalog-table-sync@0.0.0-alpha-20260224145132
