# Spec code standard

- Import `test` and `expect` from the target fixture so every spec receives the same page-scoped setup.
- Keep expected values in typed data modules and route stubs in target utilities, not in test bodies.
- Keep specs focused on user-visible behavior. Avoid direct page interactions that belong in page objects.
- Use ESM `.js` suffixes and the configured aliases consistently.
- Do not read credentials or environment files from tests.
