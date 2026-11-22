# app-switcher

The app switcher shared by the crunchyapple.xyz apps: a grid button that opens
a panel of links to every app, like the Google apps menu.

## Add it to an app

Install it from a release tag:

```bash
pnpm add github:digorgonzola/app-switcher#v0.1.4
```

Render it in the app shell and import the styles once:

```tsx
import { AppSwitcher } from 'app-switcher'
import 'app-switcher/styles.css'

<AppSwitcher current="roster" align="end" />
```

- `current` is the app's id in [`src/apps.ts`](src/apps.ts). Its tile is
  marked as the current page.
- `align` is the edge of the button that the panel lines up with: `end` (the
  default) for a top bar, `start` for a left rail.

The package ships TypeScript source. The app's Vite build compiles it.

Peer dependencies: `react` 18 or 19 and `lucide-react`.

### Design tokens

The styles use these CSS custom properties, which the app must define:
`--accent`, `--accent-subtle`, `--border`, `--focus-ring`,
`--font-size-14`, `--font-weight-medium`, `--line-height-snug`,
`--radius-container`, `--radius-control`, `--shadow-float`, `--space-4`,
`--space-8`, `--space-12`, `--space-16`, `--space-48`, `--space-96`,
`--surface-hover`, `--surface-raised`, `--target-touch`, `--text-on-accent`,
`--text-primary`, `--text-secondary`.

## Add an app to the suite

1. Add it to `APPS` in [`src/apps.ts`](src/apps.ts).
2. Bump `version` in `package.json`, merge, and push a matching tag
   (`git tag v0.2.0 && git push origin v0.2.0`).
3. Renovate opens a PR in each app that uses the switcher.

The new app must be behind the same Cloudflare Access team
(`crunchyapple.cloudflareaccess.com`), so switching apps does not ask for a
new sign-in.

## Develop

```bash
pnpm install
pnpm test
pnpm typecheck
```
