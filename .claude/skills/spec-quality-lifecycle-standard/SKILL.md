# Spec quality and lifecycle standard

- Start each test from a known page state through the shared fixture.
- Assert navigation immediately after navigation and assert the user-visible terminal result after actions.
- Use web-first assertions instead of fixed waits.
- Keep tests independent and avoid conditionals that change coverage.
- These target flows render typed mocked reference data and do not mutate persistent state, so no database cleanup or destructive teardown fixture is needed.
- Keep retries at zero so failures remain visible.
