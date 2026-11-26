# Spec data standard

- Keep expected UI values and mock payloads in typed data modules under `playwright-tests/site/data`.
- Treat the current page-scoped mock data as read-only simulated/reference data.
- Keep route stubs deterministic and isolated to the browser context under test.
- Do not add credentials, token refresh, transactional identity setup, environment matrices, live API provisioning, or orphan cleanup for flows that do not create persistent state.
- Never commit secrets or copy source environment data.
