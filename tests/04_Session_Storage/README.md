# 04 — Session Storage

Capture authenticated browser state (cookies and local storage) once and reuse it across tests to skip repeated UI login flows.

---

## 🎯 Learning Objectives

- Save authenticated browser state with `context.storageState({ path })`.
- Load saved session state into Playwright Test suites with `test.use({ storageState })`.
- Navigate directly to protected routes (dashboard, settings) without logging in again.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 228 | [`228_Session.spec.ts`](./228_Session.spec.ts) | Standalone script that logs in and writes state to `./user-session.json` |
| 229 | [`229_VWO_Test.spec.ts`](./229_VWO_Test.spec.ts) | Uses `test.use({ storageState: './user-session.json' })` to open dashboard and settings directly |

> **Security Note:** Do not commit real credentials or live `user-session.json` tokens to public repositories. `user-session.json` is excluded in `.gitignore`.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`context.storageState({ path })`** | Persist cookies and storage origins to a JSON file |
| **`test.use({ storageState })`** | Pre-authenticate a browser context for tests in the file/describe block |
| **`expect(page).toHaveURL()`** | Verify direct access to authenticated routes |

---

## ▶️ Run the Tests

```bash
# 1. Generate/refresh user-session.json first (run via ts-node or node after compiling)
# 2. Run the session-reuse spec
npx playwright test tests/04_Session_Storage/229_VWO_Test.spec.ts
```
