# 08 — Frames & iFrames

Interact with elements inside single frames, multi-frame `<frame>` layouts, and deeply nested `<iframe>` hierarchies using Playwright's `frameLocator()`.

---

## 🎯 Learning Objectives

- Scope locators inside an iframe with `page.frameLocator()`.
- Count and inspect `<frame>` elements across multi-frame pages (`all()`, `getAttribute()`).
- Chain `frameLocator()` calls to reach 3-level nested iframes (`#pact1` → `#pact2` → `#pact3`).
- Fill forms, select options, click controls, and read output inside frame boundaries.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 239 | [`239_iFrames.spec.ts`](./239_iFrames.spec.ts) | Single iframe (`#frame-one`) — vehicle form fill, `<select>`, submit, read output |
| 240 | [`240_Multi_Frames.spec.ts`](./240_Multi_Frames.spec.ts) | Multi-frame page — reads header from `[name='main']`, lists all `//frame` elements, clicks link in `[name='side']` |
| 241 | [`241_Nested_Iframes.spec.ts`](./241_Nested_Iframes.spec.ts) | 3-level nested iframes on SelectorsHub (`#pact1` → `#pact2` → `#pact3`) |

---

## 📝 Tasks / Exercises

| File | Topic |
|------|-------|
| [`Tasks/TTA_Nested-IFrames.spec.ts`](./Tasks/TTA_Nested-IFrames.spec.ts) | 3-level nested iframes exercise on TTA (`#pact1` → `#pact2` → `#pact3`) |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`page.frameLocator(selector)`** | Create a `FrameLocator` scoped to a frame/iframe |
| **Chained `frameLocator()`** | Traverse nested iframes: `frame1.frameLocator('#pact2').frameLocator('#pact3')` |
| **`page.locator('//frame').all()`** | Enumerate frames and inspect `name` / `src` attributes |
| **`FrameLocator` actions** | Use standard `fill()`, `selectOption()`, `click()`, `innerText()` inside frames |

---

## 🌐 Target Sites

| Site | Used In |
|------|---------|
| [TTA — Frames](https://app.thetestingacademy.com/playwright/frames/) | 239 |
| [TTA — Multi Frames](https://app.thetestingacademy.com/playwright/frames/multi-frames) | 240 |
| [SelectorsHub — iFrame Scenario](https://selectorshub.com/iframe-scenario/) | 241 |
| [TTA — Nested iFrames](https://app.thetestingacademy.com/playwright/frames/nested-iframes) | Exercise |

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/08_Frames_iFrames/

# Run only the exercise
npx playwright test tests/08_Frames_iFrames/Tasks/TTA_Nested-IFrames.spec.ts

# Run in headed mode
npx playwright test tests/08_Frames_iFrames/ --headed
```
