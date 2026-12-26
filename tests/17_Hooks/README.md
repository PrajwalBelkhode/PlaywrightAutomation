# 17 — Hooks & Test Control

Organize and control Playwright test execution with test annotations (`skip`, `slow`, `fixme`, `fail`), `test.step()`, lifecycle hooks (`beforeAll`, `beforeEach`, `afterEach`, `afterAll`), and `test.describe.serial()`.

---

## 🎯 Learning Objectives

- Apply runtime test modifiers: `test.skip(condition, reason)`, `test.slow()`, `test.fixme()`, `test.fail()`.
- Structure readable test reports using `test.step()`.
- Run setup and teardown via `beforeAll`, `beforeEach`, `afterEach`, and `afterAll`.
- Capture full-page failure screenshots in `afterEach` by comparing `testInfo.status !== testInfo.expectedStatus`.
- Force ordered execution within a suite with `test.describe.serial()`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 258 | [`258_Test_Hooks.spec.ts`](./258_Test_Hooks.spec.ts) | Conditional `test.skip()`, conditional `test.slow()`, `test.fixme()`, and `test.fail()` |
| 259 | [`259_Grouped_Test.spec.ts`](./259_Grouped_Test.spec.ts) | Multi-step login validation grouped with `test.step()` |
| 260 | [`260_Test_Before_After.spec.ts`](./260_Test_Before_After.spec.ts) | `beforeAll`, `beforeEach`, `afterEach` (failure screenshot to `out/`), and `afterAll` |
| 261 | [`261_Group_Describe.spec.ts`](./261_Group_Describe.spec.ts) | `test.describe.serial()` checkout suite alongside parallel standalone tests |

> **Note:** When a test fails in `260_Test_Before_After.spec.ts`, `afterEach` saves a full-page screenshot to `out/fail-<test-title>.png` at the repo root.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`test.skip(cond, reason)`** | Conditionally skip tests (e.g., by `browserName`) |
| **`test.slow(cond, reason)`** | Triple timeout conditionally |
| **`test.fixme()`** | Skip broken tests until fixed |
| **`test.fail()`** | Expect a test to fail until the underlying feature ships |
| **`test.step(name, fn)`** | Label logical sections in reports and traces |
| **`beforeAll` / `afterAll`** | One-time per-worker setup and teardown |
| **`beforeEach` / `afterEach`** | Per-test setup and cleanup (with `testInfo` inspection) |
| **`test.describe.serial()`** | Execute dependent tests sequentially while other tests run in parallel |

---

## 🌐 Target Sites

- [TTA — Multiple Element Filter](https://app.thetestingacademy.com/playwright/multiple_element_filter.html)
- [TTA — Playwright Practice Index](https://app.thetestingacademy.com/playwright/)

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/17_Hooks/

# Run lifecycle hooks example
npx playwright test tests/17_Hooks/260_Test_Before_After.spec.ts
```
