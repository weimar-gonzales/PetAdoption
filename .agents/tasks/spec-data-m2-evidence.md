# M2 data sourcing implementation evidence

## Implementation

- Added `playwright-tests/site/data/home.data.ts` as the typed TypeScript source for the simulated auth response, simulated pet-list response, route patterns, pet listing contract, and home-page expected values.
- Updated `playwright-tests/site/tests/home.spec.ts` to consume that source. The spec still calls `page.route(...).fulfill(...)`, so the simulated browser/API boundary remains explicit, but response bodies, statuses, content type, route patterns, and expected values are no longer declared there.
- Updated `playwright-tests/site/fixtures.ts` and `playwright-tests/site/pages/home.page.ts` so page-object text locators use the typed expected-value contract instead of duplicated literals.
- Removed the unused static `id: 1` from the simulated pet. The smoke test only needs the rendered listing fields and does not need a database identity.
- Kept the single smoke scenario as one test. There are no genuinely different data rows to parameterize, so no synthetic data-driven title or row identifier was added.
- Used no JSON/CSV or file-based loader. File validation is therefore not applicable.

## Checks

Commands were run from `C:\PetAdoption\playwright-tests`:

| Command | Result |
|---|---|
| `npm run typecheck` | Passed before the runtime check. |
| `npm run test:chromium` | The first run reached the test but failed because the pre-existing `locator('title')` assertion used `toHaveText`, which returned an empty text node for the document title; the HTML reporter then remained open until the command timeout. |
| `npm run typecheck` | Passed after changing the assertion to Playwright's `toHaveTitle` page assertion. |
| `npm run test:chromium` | Passed after the fix: 1 test passed in 4.7 seconds. |

No required command was unavailable. npm emitted the existing `Unknown user/env config "email"` warnings, but both final checks exited successfully.

## Scope and preservation review

- `C:\PetAdoption\.gitignore` was already modified before this task and was not edited.
- `C:\PetAdoption\.github\workflows\playwright.yml` was already untracked before this task and was not edited.
- The existing untracked Playwright project files were preserved. Only the four M2 implementation paths listed above were changed or added; package metadata, runner configuration, README, and TypeScript configuration were not changed.
- The M0 report `C:\PetAdoption\.agents\tasks\spec-data-m0-assessment.md` was not modified.
- No database, credentials, persistent transactional data, environment configuration, branch, or unrelated source file was changed.
