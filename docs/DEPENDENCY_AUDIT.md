# Dependency Audit

This repository is a public demo/showcase. It is not intended for production self-hosting as-is.

## Current Audit Summary

`npm audit` currently reports 5 unresolved vulnerabilities:

- 1 moderate
- 4 high

Reported advisory chain:

- `glob` via `eslint-config-next`
- `next` advisories
- `postcss` via `next`

## Fix Attempt

`npm audit fix` did not resolve the reported advisories.

`npm audit fix --force` would upgrade the framework stack to:

- `next@16.2.4`
- `eslint-config-next@16.2.4`

That upgrade may introduce breaking changes and should not be applied directly on `main`.

## Decision

Do not run `npm audit fix --force` on `main`.

The current demo remains on the working Next.js 14.2.35 stack to preserve the public showcase behavior.

## Recommended Next Step

Test the Next.js 16 upgrade in a separate branch:

```bash
git checkout -b chore/test-next-16-upgrade
npm audit fix --force
npm run build
```

Review framework migration notes, App Router behavior, lint changes, and UI/runtime behavior before merging any upgrade.

## Current Build Status

`npm run build` passes on the current Next.js 14.2.35 demo stack.

