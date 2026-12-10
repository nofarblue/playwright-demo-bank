# DemoBank + Playwright

A small, self-contained demo banking app with a Playwright test suite, built
to run in CI without depending on any external staging environment.

## The app

`app/` is a static login + dashboard flow:

- **Login** (`index.html`) - username/password form (demo creds:
  `jsmith@demo.io` / `Demo123!`).
- **Dashboard** (`dashboard.html`) - account balance, recent transactions,
  a "threat activity" security widget, and a "pending approvals" checklist
  you can add to and check off.

`server.js` serves `app/` with zero dependencies, so Playwright can boot the
whole app itself via its `webServer` config - no external service, API key,
or backend required to run the suite.

## Tests

- `tests/login.spec.ts` - valid/invalid credential flows, plus one test using
  the Harness AI Test SDK to visually confirm a successful login.
- `tests/dashboard.spec.ts` - balance/transactions assertions, plus an AI
  assertion against the threat-activity widget.
- `tests/approvals.spec.ts` - add and complete a pending approval.

The AI-assertion tests use `@harness/ai-test-sdk` and need
`HARNESS_AI_API_KEY` / `HARNESS_AI_API_ENDPOINT` set in the environment; the
rest of the suite runs with plain Playwright assertions and needs nothing
extra.

## Running locally

```bash
npm install
npx playwright install --with-deps
npm test
```

`npm test` runs `playwright test`, which starts `node server.js` on port
4000 automatically before the tests execute.
