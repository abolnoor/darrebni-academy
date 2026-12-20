# 0001. Keep ESLint 10 despite peer-dependency warnings

- Status: Accepted
- Date: 2026-12-20

## Context

`npm install` (locally, in CI and on Vercel) prints `ERESOLVE overriding peer dependency` warnings.
The project uses ESLint 10, the version `create-next-app` installs today. `eslint-config-next@16.5.3`
bundles `eslint-plugin-import`, `eslint-plugin-jsx-a11y` and `eslint-plugin-react`, which still declare
peer support only up to ESLint 9.

The warnings do not affect the result: `npm run lint`, the type check, all tests and the build pass.
Vercel also shows `Unknown env config "cache-dir"`, which comes from Vercel's build image, not this project.

## Options considered

| Option | Result |
| --- | --- |
| Keep ESLint 10 (chosen) | Warnings at install time; supported ESLint version; lint works |
| Downgrade to ESLint 9 | Peer warnings gone, but npm now warns that ESLint 9 is unsupported |
| `legacy-peer-deps=true` in `.npmrc` | Silences all peer warnings, including future real conflicts |

## Decision

Keep ESLint 10 and accept the install warnings. Do not silence them with `legacy-peer-deps`.

## Consequences

- Install logs show 2–3 known warnings. They are expected until the plugins declare ESLint 10 support.
- Dependabot opens weekly update PRs; when `eslint-config-next` or its plugins ship ESLint 10 support,
  CI verifies the update and the warnings disappear.
- Tracked in a GitHub issue; close it when `npm ci` runs without `ERESOLVE` warnings.
