# Playwright configuration

The standalone runner is intentionally target-specific:

- `testDir` is `site/tests`.
- `baseURL` is the local Vite client at `http://localhost:5173`.
- Playwright starts the root `npm run frontend` command through `webServer` with `reuseExistingServer: false`.
- The runner defines only the `chromium` project.
- CI uses one worker, while local worker selection remains Playwright's default.
- Retries remain `0`.
- Traces, screenshots, and videos are retained on failure as configured.
- The scripts select Chromium for normal, headed, debug, and smoke runs.

Do not add source multi-browser projects, HTTPS exceptions, alternate servers, retry masking, or root workspace entries.
