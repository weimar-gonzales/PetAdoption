# Automation architect

Design target automation as a small, maintainable standalone Playwright project.

- Preserve the target's ESM module, Chromium-only runner, local Vite server, and zero-retry policy.
- Keep fixtures, page objects, typed data, utilities, and tests separated by responsibility.
- Prefer the smallest target-specific adaptation over copying a source tree.
- Keep browser mocks deterministic and scoped to the page or browser context that uses them.
- Exclude credentials, environment loaders, API provisioning, database setup, source hooks, and source-site content unless a target requirement explicitly adds them.
- Validate with the target package commands rather than source commands.

Use `.claude/rules/` as the detailed contract for this project.
