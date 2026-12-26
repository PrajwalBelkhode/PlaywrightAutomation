# 03 — Locators & Commands

Core Playwright navigation options, locator strategies (**CSS**, **XPath**, **`getByRole`**), keystroke simulation, browser cookies, and end-to-end form practice flows.

---

## 🎯 Learning Objectives

- Control navigation completion with `waitUntil` (`commit`, `domcontentloaded`, `load`, `networkidle`).
- Pass custom HTTP `Referer` headers per navigation or across an entire context (`extraHTTPHeaders`).
- Locate elements using CSS selectors, XPath, and accessible ARIA roles (`getByRole()`).
- Work with multi-match locators (`count()`, `first()`, `nth()`, `last()`).
- Simulate human typing with `pressSequentially()` and navigate history with `goBack()`.
- Read and inject browser cookies with `context.cookies()` and `context.addCookies()`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 219 | [`219_Commands.spec.ts`](./219_Commands.spec.ts) | `page.goto()` with `waitUntil` strategies (`commit`, `domcontentloaded`, `load`, `networkidle`) |
| 220 | [`220_GotoCommands.spec.ts`](./220_GotoCommands.spec.ts) | Default `goto()`, URL assertions, and per-call custom `referer` option |
| 221 | [`221_Referer_command.spec.ts`](./221_Referer_command.spec.ts) | Setting `Referer` across a context via `extraHTTPHeaders` |
| 222 | [`222_Automation_app.vwo.com.spec.ts`](./222_Automation_app.vwo.com.spec.ts) | VWO login interactions using CSS ID locators and auto-waiting |
| 223 | [`223_XPath.spec.ts`](./223_XPath.spec.ts) | VWO login interactions using `xpath=` locators |
| 224 | [`224_GetByRole.spec.ts`](./224_GetByRole.spec.ts) | Accessible locating with `page.getByRole('link', { name, disabled })` |
| 225 | [`225_CSS_Locators.spec.ts`](./225_CSS_Locators.spec.ts) | CSS combinators (`div.first > span`) with `count()`, `first()`, `nth()`, `last()` |
| 226 | [`226_PressSequentially.spec.ts`](./226_PressSequentially.spec.ts) | Keystroke-by-keystroke typing with `pressSequentially(..., { delay })` and `page.goBack()` |
| 227 | [`227_Cookies.spec.ts`](./227_Cookies.spec.ts) | Reading existing cookies (`context.cookies()`) and adding cookies (`context.addCookies()`) |

---

## 📝 Tasks / Exercises

| File | Topic |
|------|-------|
| [`Tasks/Automation_cura.spec.ts`](./Tasks/Automation_cura.spec.ts) | CURA Healthcare login flow and `#appointment` URL assertion |
| [`Tasks/VWO_Free_Trial.spec.ts`](./Tasks/VWO_Free_Trial.spec.ts) | VWO Free Trial form validation — business-email error message check |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`page.goto(url, { waitUntil, referer })`** | Control load strategy and send a custom referrer |
| **`extraHTTPHeaders`** | Attach headers like `Referer` to every request in a context |
| **`page.locator()`** | Lazy, auto-waiting CSS and `xpath=` locators |
| **`page.getByRole()`** | Locate controls by ARIA role and accessible name |
| **`first()` / `nth()` / `last()` / `count()`** | Inspect specific items in multi-element matches |
| **`pressSequentially(text, { delay })`** | Emit real key events with per-key delay |
| **`context.cookies()` / `addCookies()`** | Inspect and inject browser cookies |

---

## 🌐 Target Sites

- `https://app.vwo.com/` & `https://vwo.com/free-trial/`
- `https://katalon-demo-cura.herokuapp.com/`
- `https://awesomeqa.com/css/` & `https://awesomeqa.com/practice.html`
- `https://example.com`

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/03_Locators_Commands/

# Run only tasks
npx playwright test tests/03_Locators_Commands/Tasks/

# Run a specific file in headed mode
npx playwright test tests/03_Locators_Commands/225_CSS_Locators.spec.ts --headed
```
