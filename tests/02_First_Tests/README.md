# 02 — First Tests (Browser, Context & Pages)

Learn Playwright's three-level object hierarchy — **Browser → BrowserContext → Page** — from standalone scripts to Playwright Test fixtures, custom context options, and shared context reuse.

---

## 🎯 Learning Objectives

- Write your first Playwright test with `@playwright/test` and basic assertions.
- Understand the isolation model: `Browser` → `BrowserContext` → `Page`.
- Run multiple isolated users (contexts) and multiple tabs (pages) in a single browser instance.
- Configure context options such as `viewport`, `locale`, `timezoneId`, `geolocation`, and `permissions`.
- Reuse context options across tests in a suite with `test.use()`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 211 | [`211_First_runnning_Test.spec.ts`](./211_First_runnning_Test.spec.ts) | First Playwright test — navigate to VWO, assert title and logo locator |
| 212 | [`212_Browser_Context_Pages.spec.ts`](./212_Browser_Context_Pages.spec.ts) | Manual lifecycle: launch browser, create context, open page, close in reverse order |
| 213 | [`213_Multi_Context.spec.ts`](./213_Multi_Context.spec.ts) | Two isolated user contexts (Admin & Viewer) inside one browser |
| 214 | [`214_Multiple_Page.spec.ts`](./214_Multiple_Page.spec.ts) | Multiple tabs (pages) sharing a single browser context |
| 215 | [`215_TEST_PW.spec.ts`](./215_TEST_PW.spec.ts) | Automatic test isolation via the built-in `{ page }` fixture |
| 216 | [`216_Manual_context.spec.ts`](./216_Manual_context.spec.ts) | Creating multiple manual contexts using the `{ browser }` fixture |
| 217 | [`217_Manual_context_options.spec.ts`](./217_Manual_context_options.spec.ts) | Custom desktop/mobile context options (`viewport`, `locale`, `timezoneId`, `geolocation`, `permissions`) |
| 218 | [`218_Context_reuse.spec.ts`](./218_Context_reuse.spec.ts) | Applying shared context settings across tests via `test.use()` |

---

## 📝 Tasks / Exercises

| File | Topic |
|------|-------|
| [`Tasks/01_Single_Browser_Multi_context_Multi_page.spec.ts`](./Tasks/01_Single_Browser_Multi_context_Multi_page.spec.ts) | One browser with separate Superadmin and trial user contexts |
| [`Tasks/02_Single_Context_Multiple_pages.spec.ts`](./Tasks/02_Single_Context_Multiple_pages.spec.ts) | One context opening VWO Login and CURA Healthcare in separate tabs |
| [`Tasks/03_Shared_context.spec.ts`](./Tasks/03_Shared_context.spec.ts) | `test.describe()` suite reusing viewport and locale via `test.use()` |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`chromium.launch()`** | Manually start a browser instance (`212`–`214`) |
| **`browser.newContext(options)`** | Create an isolated session with optional viewport, locale, geolocation, permissions |
| **`context.newPage()`** | Open a new tab inside a context |
| **`{ page }` / `{ browser }` fixtures** | Let Playwright Test manage lifecycle and isolation |
| **`test.use({ viewport, locale })`** | Share context configuration across tests in a describe block |

---

## 🌐 Target Sites

- `https://app.vwo.com/` / `https://vwo.com/`
- `https://example.com`
- `https://katalon-demo-cura.herokuapp.com/`

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/02_First_Tests/

# Run only tasks
npx playwright test tests/02_First_Tests/Tasks/

# Run a specific file in headed mode
npx playwright test tests/02_First_Tests/217_Manual_context_options.spec.ts --headed
```
