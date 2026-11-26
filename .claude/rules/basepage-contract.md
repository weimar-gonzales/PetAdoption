# BasePage contract

Applies to `playwright-tests/site/pages/**/*.ts` and the page fixture.

- Page objects extend `BasePage` and receive a Playwright `Page` in the constructor.
- `currentPage` exposes the underlying page for spec-level URL assertions.
- `navigate(path)` accepts a target-relative path and delegates navigation to the configured base URL.
- Keep locators as lazy getters so they resolve against the current DOM when used.
- Keep page-object methods focused on user actions and navigation. Assertions belong in specs.
- Keep expected values in typed data modules rather than scattering literals through page objects.
- Use the target ESM import convention, including `.js` suffixes.
