# 01 — Basics

Introduction to Playwright Test fundamentals — navigating to a page, asserting page titles, and controlling test execution with built-in test annotations.

---

## 🎯 Learning Objectives

- Write basic tests using `test()` and `expect()` from `@playwright/test`.
- Navigate to URLs with `page.goto()` and verify page titles with exact strings and regex (`toHaveTitle()`).
- Control execution using annotations: `test.skip()`, `test.only()`, `test.fail()`, `test.slow()`, and conditional skipping via `browserName`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 209 | [`209.spec.ts`](./209.spec.ts) | Navigates to `https://app.vwo.com` and asserts exact title `'Login - Wingify'` |
| 210 | [`210_Test_Annotation.spec.ts`](./210_Test_Annotation.spec.ts) | Title regex check plus `skip`, `only`, `fail`, `slow` (commented), and conditional skip annotations |

> **Note:** `210_Test_Annotation.spec.ts` leaves `test.only()` active as a demo. With `forbidOnly: !!process.env.CI` in `playwright.config.ts`, CI runs will fail unless `test.only()` is removed or commented out.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`page.goto(url)`** | Navigate the browser page to a target URL |
| **`expect(page).toHaveTitle()`** | Assert exact string (`'Login - Wingify'`) or regex (`/Playwright/`) |
| **`test.skip()` / `test.skip(cond, reason)`** | Unconditionally or conditionally skip a test |
| **`test.only()`** | Focus execution on a single test locally |
| **`test.fail()`** | Mark a test as expected to fail |
| **`test.slow()`** | Triple the default test timeout (shown commented out) |

---

## 🌐 Target Sites

| Site | Used In |
|------|---------|
| [VWO Login](https://app.vwo.com) | 209 |
| [Playwright Docs](https://playwright.dev/) | 210 |

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/01_Basics/

# Run a specific spec file
npx playwright test tests/01_Basics/209.spec.ts

# Run in headed mode
npx playwright test tests/01_Basics/ --headed
```
