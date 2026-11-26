# Playwright quality scan

## Scope and evidence

This scan covers the standalone TypeScript Playwright suite and its support files:

- `playwright-tests/site/data/home.data.ts`
- `playwright-tests/site/fixtures.ts`
- `playwright-tests/site/pages/home.page.ts`
- `playwright-tests/site/tests/home.spec.ts`
- `playwright-tests/playwright.config.ts`
- `playwright-tests/README.md`
- `README.md`
- `client/src/App.jsx`
- `client/src/App.test.jsx`

`C:\PetAdoption\docs\test-cases\` is absent. A separate `spec-quality-lifecycle-standard` document is also absent. The task brief is the only quality standard used for this scan. No requirement, oracle, test data, or lifecycle behavior was invented.

The existing suite contained one browser test before FEAT-002, `Public home :: shows the public home and pet listing`. FEAT-002 adds the evidence-backed signed-out adoption-gate test. Both tests use a page-scoped `HomePage`, typed route data, and page-scoped stubs for the unauthenticated `/api/auth/me` and public `/api/pets` requests. Neither test performs a persistent application mutation.

## Quality scan matrix

| Rule or pattern | Finding | Disposition and evidence |
| --- | --- | --- |
| Preconditions | The test provisions the signed-out auth response and deterministic pet response before navigation. | Already supported by the route setup. The page object's `goto` now also asserts the resulting home URL before the page assertions run. No additional business precondition was added because the repository has no test-case handoff defining one. |
| Teardown for persistent mutations | No test creates users, pets, adoption requests, files, or database records. | Not applicable. Playwright page/context teardown is sufficient; no database cleanup was added. |
| Web-first assertions | The test uses Playwright `expect` assertions for title, visibility, and the pet card. | Already compliant. These assertions wait on observed browser state rather than using fixed timing. |
| Action-result assertions | Navigation was the only browser action in the existing test and previously had no explicit result assertion. | Fixed in `HomePage.goto()`: `expect(page).toHaveURL('/')` follows `page.goto('/')`. The title, listing, form, and card assertions verify the rendered result. |
| Test independence | Route stubs and the `HomePage` instance are created within each test/page fixture. | Already compliant. No global mutable test data or shared browser state is used. |
| Conditionals in test bodies | `home.spec.ts` contains no conditionals, loops, or retry logic. | Already compliant. Application conditionals and environment selection in application/configuration code are outside the test body. |
| Navigation assertions | The smoke test previously relied on `page.goto` completing without checking the URL. | Fixed by the delegated web-first URL assertion in `HomePage.goto()`. |
| Specific values | Expected title, headings, form name, pet name, route status, and response bodies are typed and explicit in `home.data.ts`. | Already compliant. The test does not use broad text-only or timing-based success criteria. |
| Locator delegation | Role-based locators and pet-card scoping are owned by `HomePage`; the test consumes those locators. | Already compliant. The URL wait is also owned by `HomePage.goto()`. Network route fulfillment remains in the test because it is test data provisioning, not a UI locator or interaction. |
| Wait delegation | The page object owns the navigation wait and assertion. | Fixed as part of the navigation/action-result change. No `waitForTimeout` or arbitrary polling is present. |
| Fixed sleeps | No fixed sleeps occur in the test, page object, fixture, or configuration. | Already compliant. |
| Shared mutable data | `homePageData` uses readonly types and is consumed as deterministic route/expected-value data. | Already compliant. Each test gets its own page and route handlers. |
| Uncontrolled network | The application requests used by this test, `/api/auth/me` and `/api/pets`, are fulfilled by page-scoped handlers. | Already compliant for the documented client-only scope. Vite-served application assets remain local; no live API, MySQL, or credentials are required. |
| Retry-based flake masking | The configuration previously retried CI failures twice. | Fixed by setting `retries: 0`. The suite now reports a failure instead of masking it with a retry. CI still uses one worker for deterministic execution. |
| Runner scope and external timing | The Chromium project starts the Vite client through the configured `webServer`; there is no competing server or external timing dependency. | Already compliant. `reuseExistingServer: false` remains in place and port 5173 stays under Playwright control. |

## Changed files and fixes

- `playwright-tests/site/pages/home.page.ts`: retained the FEAT-001 navigation assertion and added delegated `petDialog` and `loginHeading` locators plus `openPetProfile()` and `applyToAdopt()` actions with dialog/result assertions.
- `playwright-tests/site/data/home.data.ts`: added the typed `loginHeading` expected value, `Welcome back`, for the signed-out result.
- `playwright-tests/site/tests/home.spec.ts`: added the independent signed-out Luna adoption-gate test with page-scoped 401/auth and deterministic pets route fulfillments, web-first card/dialog/navigation assertions, and no mutation.
- `playwright-tests/playwright.config.ts`: FEAT-001 changed retries to `0`; FEAT-002 made no config change.
- `.agents/tasks/test-quality-lifecycle-standard/quality-scan.md`: recorded the scan, FEAT-002 test evidence, selected lifecycle, changed files, flaky-pattern findings, and verification results.
- `.agents/tasks/test-quality-lifecycle-standard/features/FEAT-001.json`: prior completed handoff consumed by FEAT-002; no FEAT-001 implementation was redone.
- `.agents/tasks/test-quality-lifecycle-standard/features/FEAT-002.json`: records this feature's completed implementation, exact verification commands/results, and lifecycle evidence.

No application source behavior changed. No fixture, README, database setup, or teardown change was needed because the added test reuses the page-scoped fixture and creates no persistent records.

## FEAT-002 implementation and lifecycle evidence

The new test is `playwright-tests/site/tests/home.spec.ts :: requires sign-in before applying to adopt Luna`. Its intent is supported by the repository README browser-flow statement and `client/src/App.test.jsx :: requires sign-in before applying to adopt`. It reuses `homePageData.authMe` with status 401 and the deterministic Luna listing, navigates through `HomePage.goto()`, asserts the Luna card and the signed-out absence of the `Welcome back` heading, opens Luna through `HomePage.openPetProfile()`, and asserts the dialog and profile heading. `HomePage.applyToAdopt()` clicks the role-based adoption action. The test then asserts the resulting `/#login` URL and the specific `Welcome back` heading. It does not enter credentials, submit an adoption, or create persistent state.

The selected lifecycle test remains exactly `playwright-tests/site/tests/home.spec.ts :: shows the public home and pet listing`:

- **DEFINE:** `homePageData` in `playwright-tests/site/data/home.data.ts` supplies typed auth and pet route response bodies plus the explicit title, headings, form, and Luna values used by the test.
- **PROVISION:** the test installs page-scoped fulfillments for `**/api/auth/me` with the 401 authentication response and `**/api/pets**` with the deterministic Luna response before `HomePage.goto()`.
- **USE:** `HomePage.goto()` navigates to `/` and asserts the URL. The test uses web-first assertions for the document title, hero heading, browse link, listing heading, form, and Luna card. This is simulated client behavior over local Vite assets and stubbed read-only API responses, not a live transactional adoption flow.
- **CLEAN:** Playwright tears down the test page and browser context. No database, file, user, pet, or adoption record exists to delete, so no transactional teardown fixture is applicable.

The lifecycle target is unambiguous from the only existing Playwright test title and source, but no formal TC identifier or handoff exists under `docs/test-cases/`. No identifier was invented.

## Flaky-test findings

No fixed sleeps, uncontrolled live API calls, shared mutable browser state, conditional test paths, or arbitrary waits were found. The only masking pattern found was the CI retry setting, which was removed. The route stubs use stable response objects, and the page-scoped fixture isolates browser state. The test creates no persistent transactional data, so adding cleanup would add unnecessary complexity rather than improve isolation.

## FEAT-002 handoff

The evidence-backed signed-out adoption-gate test is implemented in `playwright-tests/site/tests/home.spec.ts :: requires sign-in before applying to adopt Luna`. It uses the existing auth and pet stubs, opens the explicit Luna card through `HomePage`, asserts the dialog result, clicks `Apply to adopt Luna`, and asserts the `/#login` URL plus `Welcome back`. It remains read-only and does not submit an adoption request.

The selected lifecycle case is `playwright-tests/site/tests/home.spec.ts :: shows the public home and pet listing`. DEFINE uses `homePageData`; PROVISION uses page-scoped auth/pets fulfillments; USE uses `HomePage.goto()` plus web-first UI assertions; CLEAN is Playwright page/context teardown because no persistent state exists. No formal test-case handoff or TC identifier exists under `docs/test-cases/`, and none was invented.

## Verification evidence

All FEAT-002 verification commands exited 0:

- `npm run typecheck` from `C:\PetAdoption\playwright-tests`: PASS, strict TypeScript compiler exited 0.
- `npm run test:chromium` from `C:\PetAdoption\playwright-tests`: PASS, both Playwright tests passed in Chromium in 5.9 seconds.
- `npm run test:chromium` from `C:\PetAdoption\playwright-tests`: PASS, repeat run passed both Playwright tests in 5.7 seconds. The configuration has `retries: 0`, so neither run relied on retries.
- `npm test` from `C:\PetAdoption`: PASS, all workspace suites passed with 22 tests passing.
- `npm run build` from `C:\PetAdoption`: PASS, the Vite client build and server syntax checks completed successfully.

The verification commands used the configured Playwright Vite web server, left port 5173 under Playwright control, and did not require MySQL, the API server, credentials, or a manually started frontend.

## Cross-FEAT convergence verification

Iteration 1 ran the full cross-FEAT integration command set after FEAT-001 and FEAT-002 were completed. All commands exited 0, no seam failure was exposed, and no implementation change was required:

- `npm run typecheck` from `C:\PetAdoption\playwright-tests`: PASS, `tsc --noEmit` exited 0.
- `npm run test:chromium` from `C:\PetAdoption\playwright-tests`: PASS, 2 tests passed in Chromium in 7.2 seconds with 1 worker and no retries.
- `npm test` from `C:\PetAdoption`: PASS, 4 test files and 22 tests passed.
- `npm run build` from `C:\PetAdoption`: PASS, Vite produced the client build and the server `node --check` checks completed successfully.

The only working-tree changes outside the completed feature commits are the pre-existing `.gitignore`, `.github/`, and `playwright-tests/` changes; they were preserved.

## Convergence review resolution

The review finding identified that the requested `C:\PetAdoption\.agents\tasks\test-quality-lifecycle-standard\quality-scan-report.md` artifact was missing even though this scan existed at `quality-scan.md`. The requested artifact has now been created as a copy of this report. No FEAT-001 or FEAT-002 implementation, test intent, or verification result changed, so both FEAT statuses remain `completed`.

Convergence verification, with exact command results:

- Command: `Test-Path -LiteralPath 'C:\PetAdoption\.agents\tasks\test-quality-lifecycle-standard\quality-scan-report.md'`; output: `True`; exit code: 0.
- Command: `Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\PetAdoption\.agents\tasks\test-quality-lifecycle-standard\quality-scan.md','C:\PetAdoption\.agents\tasks\test-quality-lifecycle-standard\quality-scan-report.md'`; comparison output: `Hashes match: True`; exit code: 0.
- Command: `git diff --check`; output: none; exit code: 0.