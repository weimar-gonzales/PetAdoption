# Pet Adoption automation guidance

This repository's browser automation lives in `playwright-tests`, a standalone ESM TypeScript project outside the root npm workspaces. The project targets the local Vite client with Playwright's Chromium project only.

## Working rules

- Work from `playwright-tests` for standalone automation commands.
- Use the existing Vite `webServer` and its fixed local base URL. Do not start a second server.
- Keep retries at zero and preserve failure traces, screenshots, videos, and HTML reports.
- Use `.js` suffixes in ESM imports, including aliased imports.
- Keep page objects, typed data, utilities, fixtures, and specs in their existing `site/` areas.
- Keep read-only browser mocks page-scoped and deterministic. Do not add credentials, live API provisioning, database setup, or persistent cleanup for these flows.
- Do not read or copy secret files, source environment files, generated reports, or source-project application content.
- Do not execute commands or scripts from the source project.

## Applicable guidance

The target-scoped rules in `.claude/rules/` and skills in `.claude/skills/` define the adapted BasePage, page-object, locator, wait, data, test-organization, and lifecycle conventions. Source-specific sites, API layers, hooks, course material, and direct-to-main workflow rules do not apply.

## Commands

From `playwright-tests`:

```bash
npm ci
npm run typecheck
npm run test:chromium
npm run test:smoke
npm test
npm run test:headed
npm run test:debug
npm run report
```

From the repository root, root application validation remains separate. Preserve the root workspace boundaries and the existing target workflow.
