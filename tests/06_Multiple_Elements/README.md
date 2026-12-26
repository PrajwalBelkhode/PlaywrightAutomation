# 06 — Multiple Elements

Locate, iterate, filter, and inspect lists of matching elements on a page, plus a form-interaction practice task.

---

## 🎯 Learning Objectives

- Extract visible text from all matching elements at once with `allInnerTexts()`.
- Obtain an array of element locators with `all()` and inspect attributes via `getAttribute()`.
- Filter and click a target item from a dynamic list.
- Combine `getByRole()`, CSS `data-testid` selectors, and `selectOption()` in a profile form.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 231 | [`231_Multiple_Elements.spec.ts`](./231_Multiple_Elements.spec.ts) | Reads `a.list-group-item` texts with `allInnerTexts()`, clicks `My Account`, and logs all `href` values using `all()` |

---

## 📝 Tasks / Exercises

| File | Topic |
|------|-------|
| [`Tasks/QA_Form.spec.ts`](./Tasks/QA_Form.spec.ts) | QA Profile form — fills First/Last Name, selects gender radio button, picks experience by index, checks profession |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`locator.allInnerTexts()`** | Retrieve an array of `innerText` values for all matched elements |
| **`locator.all()`** | Return a `Locator[]` to loop over and inspect elements asynchronously |
| **`locator.getAttribute('href')`** | Read HTML attributes from each matched element |
| **`locator.first()`** | Narrow a multi-match locator to the first element |
| **`selectOption({ index })`** | Choose a `<select>` option by index |

---

## 🌐 Target Sites

| Site | Used In |
|------|---------|
| [TTA — Multiple Element Filter](https://app.thetestingacademy.com/playwright/multiple_element_filter) | 231 |
| [TTA — Practice Form](https://app.thetestingacademy.com/playwright/tables/practice#page) | `QA_Form.spec.ts` |

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/06_Multiple_Elements/

# Run the exercise
npx playwright test tests/06_Multiple_Elements/Tasks/QA_Form.spec.ts
```
