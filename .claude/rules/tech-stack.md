# Automation stack

`playwright-tests` is a private standalone package using:

- ESM modules with `module` and `moduleResolution` set to `NodeNext`.
- Strict, no-emit TypeScript targeting ES2022.
- `noUncheckedIndexedAccess` and `noImplicitOverride` for compatible compiler safety.
- Playwright Test, TypeScript, and Node types only.
- Chromium as the sole browser project.

Keep this package outside root npm workspaces. Use `npm ci` with the standalone lockfile and do not add dependencies or scripts copied from source-specific projects without a target requirement.
