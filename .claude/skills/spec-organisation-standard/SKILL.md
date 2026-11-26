# Spec organisation standard

- Organize the one target application under `playwright-tests/site/tests/smoke/{feature}`. Do not add a fictitious site layer.
- Keep one test case per `TC`-prefixed spec file.
- Derive the describe name from the feature folder and keep the test name readable.
- Tag read-only smoke cases consistently.
- Group navigation/precondition, action, and terminal-result work with `test.step()`.
- Keep specs independent and conditional-free.
