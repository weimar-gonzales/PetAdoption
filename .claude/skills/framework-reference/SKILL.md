# Framework reference

The adapted framework reference covers the generic conventions that apply to this target:

- `BasePage` provides `currentPage` and target-relative `navigate(path)`.
- Page objects use lazy locators and asynchronous user actions.
- Specs use semantic locators, typed data, fixture-provided setup, and web-first assertions.
- Test files use `TC` names and feature-based smoke folders.
- The runner starts the local Vite client, runs Chromium only, retains failure artifacts, and never retries.

The source project's site-specific pages, credentials, API controllers, environment matrix, hooks, scripts, and course documentation are not framework dependencies for this project.
