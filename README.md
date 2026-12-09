# app-switcher

The app switcher shared by the crunchyapple.xyz apps: a grid button that opens
a panel of links to every app, like the Google apps menu.

## Add it to an app

Install it from a release tag:

```bash
pnpm add github:digorgonzola/app-switcher#v0.2.0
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

`app-switcher/tokens.css` is the one source of the suite's design tokens
("Quiet ledger"): colours, spacing, radius, type, motion, and the light and
dark schemes. Import it once, before the app's own CSS and before
`app-switcher/styles.css`:

```ts
import 'app-switcher/tokens.css'
```

Do not copy the file into an app. To change a token, edit
[`src/tokens.css`](src/tokens.css) and merge it with a `feat:` or `fix:`
commit; the release is automatic (see Releases below). A server-rendered app that has no CSS bundler copies the file
at build time instead (see the auth app's `build` script).

The switcher styles use `--accent`, `--accent-subtle`, `--border`,
`--focus-ring`, `--font-size-14`, `--font-weight-medium`,
`--line-height-snug`, `--radius-container`, `--radius-control`,
`--shadow-float`, `--space-4`, `--space-8`, `--space-12`, `--space-16`,
`--space-48`, `--space-96`, `--surface-hover`, `--surface-raised`,
`--target-touch`, `--text-on-accent`, `--text-primary` and
`--text-secondary`. All of them are in `tokens.css`.

#### Status colour names

The status colours use the `--status-*` names from bill-tracker, which is
where the tokens came from. Each status has three tokens: the text/icon
colour, `-bg` for the tint, and `-edge` for the border or rule.

| Token | Meaning | Value (light) |
|---|---|---|
| `--status-overdue` | Past due, or a destructive action | `#b3261e` |
| `--status-due-soon` | Needs a person to act | `#8a4b00` |
| `--status-paid` | Done | `#1e6b3f` |
| `--status-unpaid`, `--status-review`, `--status-dismissed` | Bill states that other apps do not use | |

Roster used `--danger`, `--warning` and `--success` before it switched. The
values are the same, so the rename is lossless: `--danger` is
`--status-overdue`, `--warning` is `--status-due-soon`, and `--success` is
`--status-paid`. The new names are still correct for roster, because the
colours keep their meaning. Do not add `--danger`, `--warning` or `--success`
back as aliases; two names for one colour is how the copies drifted.

## Add an app to the suite

1. Add it to `APPS` in [`src/apps.ts`](src/apps.ts).
2. Give the PR a Conventional Commits title, such as `feat: add the mail app`,
   and merge it. The release happens by itself (see below).
3. Renovate opens a PR in each app that uses the switcher.

The new app must be behind the same Cloudflare Access team
(`crunchyapple.cloudflareaccess.com`), so switching apps does not ask for a
new sign-in.

## Releases

Releases are automatic. When a commit lands on `main`,
[`release.yml`](.github/workflows/release.yml) runs the tests and then runs
[semantic-release](https://semantic-release.gitbook.io). It reads the commit
messages since the last tag and picks the next version:

| Commit type | Release |
|---|---|
| `fix:`, `perf:`, `revert:` | patch (`v0.2.0` to `v0.2.1`) |
| `feat:` | minor (`v0.2.0` to `v0.3.0`) |
| `BREAKING CHANGE:` in the commit footer | major (`v0.2.0` to `v1.0.0`) |
| `docs:`, `ci:`, `refactor:`, `test:`, `chore:`, `build:` | none |

If there is a release, it creates the tag `vX.Y.Z` and a GitHub release with
notes. Do not tag by hand, and do not bump `version` in `package.json`: it
stays `0.0.0-development` because the tag is the version. Apps install the tag
(`github:digorgonzola/app-switcher#vX.Y.Z`).

A `!` after the type (`feat!:`) does not count. Put `BREAKING CHANGE:` in the
footer of the commit message.

With a merge commit or a rebase merge, each commit on the PR counts. With a
squash merge, only the message of the squash commit counts, so give the PR a
Conventional Commits title.

## Develop

```bash
pnpm install
pnpm test
pnpm typecheck
```
