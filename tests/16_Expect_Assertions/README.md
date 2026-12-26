# 16 — Expect Assertions

Practice Playwright's assertion library — synchronous value assertions, auto-retrying web-first locator assertions, soft assertions, negations, URL/title checks, and UI state checks.

---

## 🎯 Learning Objectives

- Use Jest-style value matchers (`toBe`, `toBeTruthy`, `toBeFalsy`, `toBeNull`, `toBeGreaterThan`, `toEqual`).
- Use web-first locator assertions (`toBeVisible`, `toContainText`, `toHaveAttribute`, `toHaveCount`, `toHaveValue`).
- Combine non-fatal **`expect.soft()`** checks with hard assertions.
- Assert negated conditions using `.not`.
- Validate page URL/title (exact strings & regex) and element states (`toBeEnabled`, `toBeChecked`).

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 256 | [`256_Expect.spec.ts`](./256_Expect.spec.ts) | Value assertions, locator assertions (attributes & counts), soft assertions, and negations |
| 257 | [`257_URL_Assertions.spec.ts`](./257_URL_Assertions.spec.ts) | Exact & regex URL/title assertions plus visible, enabled, and checkbox checked checks |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **Value matchers** | `toBe()`, `toEqual()`, `toBeTruthy()`, `toBeFalsy()`, `toBeNull()`, `toBeGreaterThan()` |
| **Locator matchers** | `toBeVisible()`, `toContainText()`, `toHaveAttribute()`, `toHaveCount()`, `toHaveValue()` |
| **`expect.soft()`** | Record failures without stopping the test immediately |
| **`.not` negation** | Assert an element is hidden, unchecked, or text is absent |
| **Page matchers** | `expect(page).toHaveTitle()`, `expect(page).toHaveURL()` (string or regex) |
| **State matchers** | `toBeEnabled()`, `toBeChecked()`, `not.toBeChecked()` |

---

## 🌐 Target Sites

- [TTA — Multiple Element Filter](https://app.thetestingacademy.com/playwright/multiple_element_filter)
- [TTA — Practice Form](https://app.thetestingacademy.com/playwright/tables/practice.html)
- [TTA — Web Table](https://app.thetestingacademy.com/playwright/webtable.html)
- [TTA — Calendar Widget](https://app.thetestingacademy.com/playwright/widgets/calendar)

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/16_Expect_Assertions/

# Run a specific file
npx playwright test tests/16_Expect_Assertions/256_Expect.spec.ts
```
