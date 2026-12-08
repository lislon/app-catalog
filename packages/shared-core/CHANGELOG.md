# @igstack/app-catalog-shared-core

## 6.17.2

## 6.17.1

## 6.17.0

## 6.16.0

### Minor Changes

- [#344](https://github.com/lislon/app-catalog/pull/344) [`adc0f1e`](https://github.com/lislon/app-catalog/commit/adc0f1e9f8f436a53cca59190dd206b502dbc49b) Thanks [@lislon](https://github.com/lislon)! - A new "MCP servers" tab: search MCP servers by what they do, see each one's safety (read/write, needs access, sensitive data), and install it into your AI (Claude Code, Cursor, Gemini) with one click or a copied prompt; plus a shareable cart. Sources are now stored once per URL and shared between apps and MCP servers.
  - The tab replaces the `/mcp` docs page and the header's MCP button.
  - A deployment with no MCP servers answers `/mcp` with not found and shows no tab.
  - `AppCatalogData` has a new `mcpServers` field. A client reading a cached copy from an older build should treat it as optional.
  - `McpCatalogConfig` has a new `catalogMcpAvailable` flag (default `false`); set it when the deployment serves the catalog's own MCP endpoint, so install prompts point the AI at it.
  - MCP server slugs must match `^[a-z0-9][a-z0-9-]*$`; the boot sync rejects others.
  - Upgrade note: the `SourceReference` table is kept as an inert stub (no relations, not read or written), so a plain `prisma db push` stays additive on databases that hold rows. Drop it deliberately when you no longer need its data.

## 6.15.0

## 6.14.0

## 6.13.1

## 6.13.0

## 6.12.4

## 6.12.3

## 6.12.2

## 6.12.1

### Patch Changes

- [#336](https://github.com/lislon/app-catalog/pull/336) [`5b14d03`](https://github.com/lislon/app-catalog/commit/5b14d03be2dfcdae24784d66318858687c253778) Thanks [@lislon](https://github.com/lislon)! - Community tools open a tool's site in the same tab, and show when the site was last updated. Every card open and every click through to the site counts as a view. A health check that gets no answer from a site (a timeout or a refused connection) no longer marks it Not working; the card says the server can't reach it instead.

## 6.12.0

### Minor Changes

- [#335](https://github.com/lislon/app-catalog/pull/335) [`94ade32`](https://github.com/lislon/app-catalog/commit/94ade32ef879b41d8c62f2121a41e4b35f46b2ee) Thanks [@lislon](https://github.com/lislon)! - Community tools rows show the comment count, and the date a tool was added on every sort except Recently updated. The address strip that appeared on hover is gone.

## 6.11.0

### Minor Changes

- [#334](https://github.com/lislon/app-catalog/pull/334) [`38debb3`](https://github.com/lislon/app-catalog/commit/38debb3a1e84075e52f2907d6817a7a77265a012) Thanks [@lislon](https://github.com/lislon)! - Community tools: a catalog area for colleague-built sites, with search, pins, auto screenshots, tags, review and a daily health check.

## 6.10.3

## 6.10.2

## 6.10.1

## 6.10.0

## 6.9.0

## 6.8.4

## 6.8.3

## 6.8.2

## 6.8.1

## 6.8.0

## 6.7.0

## 6.6.0

## 6.5.2

## 6.5.1

## 6.5.0

## 6.4.0

## 6.3.0

## 6.2.2

## 6.2.1

## 6.2.0

## 6.1.6

## 6.1.5

## 6.1.4

## 6.1.3

## 6.1.2

## 6.1.1

## 6.1.0

## 6.0.0

## 5.0.2

### Patch Changes

- [#245](https://github.com/lislon/app-catalog/pull/245) [`b880a30`](https://github.com/lislon/app-catalog/commit/b880a303b0f593062e87184856e7589c8a2978d1) Thanks [@lislon](https://github.com/lislon)! - Search now matches names ignoring whitespace and punctuation, so a CamelCase app typed as two words (`acme pro` → `AcmePro`) or a dotted abbreviation ranks on the name tiers instead of sinking to the description tier behind unrelated apps. Applies to displayName, abbreviation and nicknames, and to the `<app>/<term>` sub-resource search.

- [#246](https://github.com/lislon/app-catalog/pull/246) [`09c014d`](https://github.com/lislon/app-catalog/commit/09c014d88a7f77afe6e9d0a5d776351e7552295c) Thanks [@lislon](https://github.com/lislon)! - Search: punctuated or one-letter queries (`c#`, `r&d`, `a b`) compare raw again instead of collapsing to a letter-only prefix that matched half the catalog; Enter on a focused result row or button no longer also opens the first result.

## 5.0.1

## 5.0.0

## 4.0.0

### Patch Changes

- [#229](https://github.com/lislon/app-catalog/pull/229) [`cbec2c5`](https://github.com/lislon/app-catalog/commit/cbec2c5b04ffddbcad3a0e50eef7161044313405) Thanks [@lislon](https://github.com/lislon)! - Search: find English names typed on a Cyrillic keyboard layout

  Typing an app name with the keyboard left on the Cyrillic layout produced a
  query like `пфещк` and no results. When a search comes back empty and the query
  contains Cyrillic, it is now re-read through the physical keys — `пфещк` becomes
  `gator` — and searched again. Queries that already have results are untouched,
  so no existing search changes its results or its ranking. Applies to the
  `"<app>/<term>"` within-app search too.
  `#149`

## 3.0.0

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

## 1.0.1

## 1.0.0

### Minor Changes

- [#185](https://github.com/lislon/app-catalog/pull/185) [`a7b251e`](https://github.com/lislon/app-catalog/commit/a7b251e83d8f297f1a3746ae69d5170720d00a83) Thanks [@lislon](https://github.com/lislon)! - Move the catalog ranking engine into shared-core and add an MCP docs page.

  `shared-core` now owns the search engine so both the UI and server-side callers
  rank resources identically. It exports `searchResources` (roots-only roll-up,
  behaviour unchanged from the previous frontend-only helper),
  `searchResourcesRanked` (same pass, but returns which field matched and how) and
  `searchWithinApp` (ranked search over one app's sub-resources, matching
  displayName, slug, aliases and description). The functions are generic over a
  structural `SearchableResource`, so no dependency on any persistence type.
  `highlightText` stays in `frontend-core`.

  `frontend-core` gains a `/mcp` route, reachable from the header view toggle,
  documenting the catalog's MCP server: endpoint, CLI one-liner and `.mcp.json`
  snippet — all built from the current origin — plus a tool reference read live
  from the server's own registry, so it cannot go stale.

## 0.18.6

## 0.18.5

## 0.18.4

## 0.18.3

## 0.18.2

## 0.18.1

## 0.18.0

## 0.4.0-alpha-20260819143830

## 0.4.0-alpha-20260818210825

## 0.4.0-alpha-20260818041444

## 0.4.0-alpha-20260817192135

## 0.4.0-alpha-20260817183828

## 0.4.0-alpha-20260814233321

## 0.4.0-alpha-20260814035133

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260813154215

## 0.4.0-alpha-20260813153122

## 0.4.0-alpha-20260813065159

## 0.4.0-alpha-20260813024744

## 0.4.0-alpha-20260812171537

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260812005550

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260812004355

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811223520

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811221253

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811214151

## 0.4.0-alpha-20260811213256

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811212059

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811181653

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811154702

## 0.4.0-alpha-20260811152919

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811142024

## 0.4.0-alpha-20260811053337

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811052504

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811051931

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260811020745

## 0.4.0-alpha-20260810232952

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260810225555

## 0.4.0-alpha-20260810213549

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260810153641

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260808192944

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807223013

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807203854

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807174540

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807164058

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807053627

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807050147

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807041139

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807033203

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807030804

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807022842

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260807003952

## 0.4.0-alpha-20260806002918

## 0.4.0-alpha-20260806002251

## 0.4.0-alpha-20260805180712

## 0.4.0-alpha-20260805143647

## 0.4.0-alpha-20260804214537

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260804172958

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260804161437

## 0.4.0-alpha-20260731185816

## 0.4.0-alpha-20260730182101

## 0.4.0-alpha-20260730170821

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260729145918

## 0.4.0-alpha-20260729145014

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260729112817

## 0.4.0-alpha-20260728193854

### Patch Changes

- Snapshot release from alpha branch

## 0.4.0-alpha-20260728181436

## 0.4.0-alpha-20260728153301

## 0.4.0-alpha-20260728040254

## 0.4.0-alpha-20260727205627

## 0.4.0-alpha-20260727202703

## 0.4.0-alpha-20260727200037

## 0.4.0-alpha-20260727044221

## 0.4.0-alpha-20260726003135

## 0.4.0-alpha-20260725214358

## 0.4.0-alpha-20260725185223

## 0.3.1-alpha-20260724220657

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260724205941

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260724172703

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260406011911

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260405015231

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260404005709

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260403020019

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260401160844

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260401160050

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260401002820

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260329185327

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260328160000

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260328155123

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260328001855

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260327223036

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260327034128

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260320140750

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260317225951

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260317200702

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260317183841

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260317175519

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260308004653

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260306003829

### Patch Changes

- Snapshot release from alpha branch

## 0.3.1-alpha-20260305175850

### Patch Changes

- Snapshot release from alpha branch

## 0.3.0

## 0.2.1

## 0.2.0

## 0.1.1-alpha-20260304050203

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303225217

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303220950

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303213545

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303212813

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303183112

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260303150843

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302172844

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302052404

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302045338

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302043803

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302040925

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260302025010

### Patch Changes

- Snapshot release from alpha branch

## 0.1.1-alpha-20260228223319

### Patch Changes

- Snapshot release from alpha branch

## 2.0.1-alpha-20260224192214

### Patch Changes

- Snapshot release from alpha branch

## 2.0.1-alpha-20260224152429

### Patch Changes

- Changed readme

## 2.0.1-alpha-20260224145405

### Patch Changes

- Alpha snapshot release

## 0.0.0-alpha-20260224145132

### Patch Changes

- Alpha snapshot release
