# @igstack/app-catalog-frontend-build-vite

## 6.17.2

## 6.17.1

## 6.17.0

## 6.16.0

## 6.15.0

## 6.14.0

## 6.13.1

## 6.13.0

## 6.12.4

## 6.12.3

## 6.12.2

## 6.12.1

## 6.12.0

## 6.11.0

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

### Patch Changes

- [#272](https://github.com/lislon/app-catalog/pull/272) [`7dc0c6f`](https://github.com/lislon/app-catalog/commit/7dc0c6fdfdf026897e2525b7b1612df3148194b0) Thanks [@lislon](https://github.com/lislon)! - Split the frontend bundle: devtools are dev-only, the detail card loads on first open, and React/TanStack/tRPC get their own long-cached vendor chunks (#120).

## 6.1.2

## 6.1.1

## 6.1.0

## 6.0.0

## 5.0.2

## 5.0.1

## 5.0.0

### Minor Changes

- [#232](https://github.com/lislon/app-catalog/pull/232) [`b4c94b4`](https://github.com/lislon/app-catalog/commit/b4c94b44cec5990d45a7c7e0282f47f5fddc093b) Thanks [@lislon](https://github.com/lislon)! - `frontendViteConfig`: let an app opt out of the bundled VitePWA with `pwa.enabled: false`

  `VitePWA()` returns an array of plugins, so an app that registers its own
  VitePWA could not drop the bundled one by filtering the returned plugin list on
  `plugin.name` — the array entry has no `name`, the filter passed it through, and
  the build ran both plugin sets: two `sw.js` writes, two `manifest.webmanifest`
  writes over the same paths, and an overwrite warning. Which of the two precache
  manifests survived was decided by plugin order.

  `pwa.enabled: false` skips the registration outright, so the app's own VitePWA
  is the only one in the build. The default is unchanged.

  The bundled manifest defaults also carried another app's `short_name` and
  `description`; they now describe this one.

### Patch Changes

- [#235](https://github.com/lislon/app-catalog/pull/235) [`5a75b18`](https://github.com/lislon/app-catalog/commit/5a75b18d8c4d23d4550d80fd738b7c10a003379d) Thanks [@lislon](https://github.com/lislon)! - The bundled PWA manifest defaults still named another app (`short_name: 'EH'`, `description: 'Jump between environments'`), which the previous changeset claimed to have fixed. They now describe App Catalog.

## 4.0.0

## 3.0.0

## 2.0.4

## 2.0.3

## 2.0.2

## 2.0.1

## 2.0.0

## 1.0.1

## 1.0.0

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
