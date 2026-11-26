# M2 data sourcing implementation plan

## Scope

Implement only the Playwright M2 data-sourcing changes described by `spec-data-m0-assessment.md`. Keep the existing browser API interception path simulated and do not add database provisioning, cleanup, environment migration, or unrelated refactoring.

## Changes

- Add a typed TypeScript data module under `playwright-tests/site/data/` for the simulated auth response, pet-list response, route patterns, and data-bearing home-page expectations.
- Remove the inline pet record, auth response, route literals, and expected UI values from the home spec.
- Pass the typed expected-value contract into the home page object through the existing fixture so page-object locators do not duplicate those values.
- Omit the unused static pet ID from the simulated record because this smoke test does not need an identity.
- Do not create file-based data or a loader. There is no file-based input to validate.
- Do not parameterize the single smoke scenario. It has no genuinely differing data rows, so a synthetic data-driven title would add no coverage.

## Verification

From `C:\PetAdoption\playwright-tests`, run `npm run typecheck` and the documented `npm run test:chromium` command if dependencies and the local runtime allow it. Record command results, scope-preservation checks, and any unavailable command in the evidence and final summary.
