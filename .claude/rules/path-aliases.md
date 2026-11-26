# Playwright path aliases

The standalone project keeps its existing aliases and adds aliases for the adapted target layout:

- `@site/*` maps to `playwright-tests/site/*`.
- `@fixtures` maps to `playwright-tests/site/fixtures.ts`.
- `@pages/*` maps to `playwright-tests/site/pages/*`.
- `@data/*` maps to `playwright-tests/site/data/*`.
- `@utils/*` maps to `playwright-tests/site/utils/*`.

Use aliases for stable cross-folder imports and `.js` suffixes for ESM module specifiers. Keep relative imports for nearby modules when that matches the existing target style. Do not introduce source-project site aliases or a multi-site tree.
