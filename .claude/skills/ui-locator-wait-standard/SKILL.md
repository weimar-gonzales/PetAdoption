# UI locator and wait standard

- Prefer role, label, heading, and title locators over CSS or positional selectors.
- Use a scoped `.pet-card` locator only where the stable target DOM requires it, then identify the card by its business name.
- Let Playwright actions provide actionability waits.
- Use web-first URL, visibility, and value assertions for terminal states.
- Do not use fixed sleeps, arbitrary polling, or retry settings to hide timing failures.
- Do not invent `data-testid` attributes that are absent from the target UI.
