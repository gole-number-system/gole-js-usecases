# 23 · Framework integrations

eSetu publishes official open‑source (MIT) packages for showing Gole numbers in every major front‑end stack. This folder collects a ready‑to‑copy snippet for each, plus a live custom‑element demo built on `@gole-number-system/gole-core`.

## Official packages

| Stack | Package | Source |
| --- | --- | --- |
| Plain JS / TS | `@gole-number-system/gole-core` | [gole-js](https://github.com/gole-number-system/gole-js) |
| React | `@gole-number-system/react-gole` | gole-js |
| React + Recharts | `@gole-number-system/react-gole-charts` | gole-js |
| React Native / Expo | `@gole-number-system/react-native-gole` | gole-js |
| Vue 3 | `@gole-number-system/vue-gole` | gole-js |
| Angular 21/22 | `@gole-number-system/angular-gole` | gole-js |
| Svelte 5 | `@gole-number-system/svelte-gole` | gole-js |
| Web components | `@gole-number-system/gole-elements` | gole-js |
| Tailwind v3/v4 | `@gole-number-system/gole-tailwind` | gole-js |
| Chart.js, ECharts, AG Grid, TanStack Table | `@gole-number-system/gole-adapters` | gole-js |
| Dart / Flutter / fl_chart | `gole_core`, `flutter_gole`, `flutter_gole_charts` | [gole-flutter](https://github.com/gole-number-system/gole-flutter) |
| Fonts (all stacks) | `@esetu-solutions/gole-number-system-fonts` (npm, v1.0.2) | [gole-number-system-fonts](https://github.com/esetu-solutions/gole-number-system-fonts) |

> Status (2 Dec 2026): `@esetu-solutions/gole-number-system-fonts` is on npm. The JS packages are on npm only as one source bundle, `@gole-number-system/gole-js@1.0.0`; `gole-core`, `react-gole` and the others return 404 on their own. This site installs `gole-js` and maps `@gole-number-system/gole-core` and `@gole-number-system/react-gole` to its source (see `tsconfig.json` and `next.config.ts`). Once the packages are published separately, install them directly and drop that mapping.

## Snippets (`snippets/`)

| File | Shows |
| --- | --- |
| `react.jsx` | `<Gole>`, `<GoleText>`, `<GoleCurrency>`, `<GolePercent>` |
| `vue.vue` | Components + `v-gole` directive |
| `angular.component.ts` | `[gole]`, `[goleText]`, `[goleFormat]`, `[goleDate]` directives |
| `svelte.svelte` | Components + `use:gole` action |
| `web-components.html` | `<gole-number>`, `<gole-text>`, `<gole-date>`, `<gole-time>` from a CDN |
| `tailwind.html` | `font-gole` utility |
| `react-native.tsx` | Expo font loading + components (PUA build) |
| `flutter.dart` | `Gole`, `GoleText`, `GoleDate`, `GoleTime` widgets |
| `django_jinja_filter.py` | Server‑side `{{ value|gole:2 }}` filter for Django / Jinja2 (tested with this repo's `gole.py`) |

## Live demo

`Demo.tsx` defines a short `<gole-number>` / `<gole-text>` pair with `customElements.define` — the same idea as the official `gole-elements` package — and updates a value live. It also shows the same values with `<Gole>` from `@gole-number-system/react-gole` (this whole Next.js site is the React integration example).

Run it from the repo root with `npm install && npm run dev`, then open http://localhost:3000/23-framework-integrations/ (or build the static site with `npm run build`; output in `out/`).

## Common rules across all integrations

1. Load **one** font build per app (Ligature by default; PUA for React Native, canvas, spreadsheets).
2. Apply the font to digits only — every official component does this for you.
3. Pass long numbers as strings / BigInt.
4. Keep the accessible label as the formatted decimal (components do this automatically).
5. Attribute: *Gole Number System™ by eSetu Solutions Pvt. Ltd. – https://www.esetu.in*.
