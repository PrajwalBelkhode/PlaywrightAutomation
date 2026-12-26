# 10 — JS Alerts

Handle native browser JavaScript dialogs — **`alert()`**, **`confirm()`**, and **`prompt()`** — using Playwright's `dialog` event listener.

---

## 🎯 Learning Objectives

- Register a one-time handler with `page.once('dialog', ...)` **before** triggering the dialog.
- Inspect `dialog.type()`, `dialog.message()`, and `dialog.defaultValue()`.
- Accept or dismiss alerts/confirms and supply input text to prompts via `dialog.accept(text)`.
- Verify resulting page state with `expect().toHaveText()`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 243 | [`243_JS_Alerts.spec.ts`](./243_JS_Alerts.spec.ts) | Handles JS Alert (`accept`), JS Confirm (`accept`, notes `dismiss`), and JS Prompt (`accept(inputText)`) |

### Scenarios in `243_JS_Alerts.spec.ts`

1. **JS Alerts — Accept 1**: Asserts message `'I am a JS Alert'` and accepts.
2. **JS Confirm — Accept 2**: Asserts type `'confirm'` and message `'I am a JS Confirm'`, accepts, and verifies `#result` reads `'You clicked: Ok'`.
3. **JS Prompt — Accept 3**: Asserts type `'prompt'` and empty default value, passes custom text to `dialog.accept(inputText)`, and verifies `#result`.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`page.once('dialog', handler)`** | Handle the next browser dialog without leaking listeners |
| **`dialog.type()` / `message()` / `defaultValue()`** | Inspect dialog metadata before responding |
| **`dialog.accept(promptText?)`** | Click OK (and optionally submit prompt input) |
| **`dialog.dismiss()`** | Click Cancel on confirm/prompt dialogs |

---

## 🌐 Target Site

- [The Internet — JavaScript Alerts](https://the-internet.herokuapp.com/javascript_alerts)

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/10_JS_Alerts/

# Run in headed mode
npx playwright test tests/10_JS_Alerts/ --headed
```
