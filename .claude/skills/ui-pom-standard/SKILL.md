# UI page-object standard

- Put target page objects in `playwright-tests/site/pages`.
- Extend `BasePage` and expose `currentPage` through the shared contract.
- Define locators as lazy getters, not constructor-created locator fields.
- Prefer semantic roles, accessible names, labels, and headings. Scope repeated controls to the relevant business entity.
- Keep page-object methods asynchronous and limited to navigation and user actions.
- Keep assertions in specs and expected values in typed data modules.
- Use `.js` import suffixes for the ESM project.
