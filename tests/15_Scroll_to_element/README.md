# 15 — Scroll to Element

Handle element scrolling, programmatic window scrolling, and lazy-loaded list verification with Playwright.

---

## 🎯 Learning Objectives

- Scroll targets into view automatically with `locator.scrollIntoViewIfNeeded()`.
- Scroll by offset or jump to top/bottom using `page.evaluate()` (`window.scrollBy` / `window.scrollTo`).
- Poll asynchronous DOM updates (lazy loading) using `expect.poll()`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 255 | [`255_ScrollToView.spec.ts`](./255_ScrollToView.spec.ts) | Scroll into view, scroll by 1000 px, jump to bottom/top, and lazy-loaded list assertion |

### Scenarios in `255_ScrollToView.spec.ts`

1. **Scrolling to view**: Scrolls to `deep-anchor` and clicks it, scrolls down 1000 px, jumps to page bottom and checks `cta-button` is enabled, then jumps back to top.
2. **Lazy loading**: Scrolls `section-lazy` and `lazy-list` into view, records initial `<li>` count, and polls with `expect.poll()` (10 s timeout) until more items load.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`locator.scrollIntoViewIfNeeded()`** | Scroll an element into the viewport before interacting |
| **`page.evaluate(() => window.scrollBy / scrollTo)`** | Execute custom scroll positions in the browser |
| **`expect.poll(fn, { timeout, message })`** | Retry an async condition until it passes |
| **`expect().toBeEnabled()`** | Assert target CTA button is interactive after scrolling |

---

## 🌐 Target Site

- [TTA — Scroll Widget](https://app.thetestingacademy.com/playwright/widgets/scroll)

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/15_Scroll_to_element/

# Run in headed mode
npx playwright test tests/15_Scroll_to_element/ --headed
```
