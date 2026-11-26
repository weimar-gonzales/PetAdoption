# Playwright automation

This directory contains the standalone TypeScript Playwright project for the Pet Adoption client. It stays outside the root npm workspaces, uses ESM imports, and runs only the Chromium project.

## Prerequisites

- Node.js 20 or newer
- npm, using the repository's `package-lock.json` files
- Port 5173 available for the Vite client

Install the root workspaces and the standalone project from the repository root:

```bash
npm ci
cd playwright-tests
npm ci
npm run install:browsers
```

`npm run install:browsers` installs the Chromium browser used by this project. GitHub Actions also installs Linux browser dependencies.

## Run tests

Run these commands from `playwright-tests`:

```bash
npm run typecheck
npm run test:chromium
npm run test:smoke
npm test
```

Useful local runner commands are:

```bash
npm run test:headed
npm run test:debug
npm run report
```

The smoke command targets `site/tests/smoke`, including `site/tests/smoke/home/TC0-public-home-listing.spec.ts` and `site/tests/smoke/adoption/TC1-signed-out-adoption.spec.ts`. The headed and debug commands still select Chromium explicitly. `report` opens the most recent HTML report.

Playwright starts the Vite client with the root `npm run frontend` script and stops it after each run. Keep port 5173 free before starting a test. Do not start a separate server manually.

## Target conventions

Page objects live under `site/pages`, test data under `site/data`, and shared helpers under `site/utils`. Use the target's ESM convention with `.js` suffixes in relative and aliased TypeScript imports. Page objects use `BasePage`, lazy locator getters, semantic locators, asynchronous actions, and web-first waits. Specs use the shared fixture, `TC`-named files, feature-based smoke folders, and `test.step()` blocks.

The adapted framework keeps the target's local Vite web server, Chromium-only project, failure artifacts, and zero-retry policy. The target uses page-scoped mocked browser responses for read-only flows, so it does not copy the source project's multi-site page objects, API controllers, credential handling, environment loader, hooks, or database setup and cleanup. No requirements document or lint script is added where the target has none.

The source project was used only as a reference for generic Playwright organization and quality guidance. Source credentials, environment files, application code, generated files, scripts, course material, and source-specific site content are excluded. Never commit secrets or generated reports.

## Test output

- `playwright-report/` contains the HTML report.
- `test-results/` contains traces, screenshots, and video captured for failed tests.

Both directories are ignored by the repository's root `.gitignore`.
