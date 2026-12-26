# 🎭 Playwright Test Suite

This directory contains **74 automated end-to-end test specs** built with [Playwright](https://playwright.dev/) and TypeScript, organized into **18 learning modules** plus **5 root-level practice specs**.

---

## 📁 Root-Level Test Files

| File | Description |
|------|-------------|
| [`23_Apr_2026_Automation_cura.spec.ts`](./23_Apr_2026_Automation_cura.spec.ts) | Login flow on the [CURA Healthcare](https://katalon-demo-cura.herokuapp.com/) demo app using `fill()` and `click()`. |
| [`25_Apr_2026_VWO_login.spec.ts`](./25_Apr_2026_VWO_login.spec.ts) | Credential testing on [VWO](https://app.vwo.com). |
| [`28_Apr_2026_VWO_Free_Trial.spec.ts`](./28_Apr_2026_VWO_Free_Trial.spec.ts) | Free trial sign-up flow on VWO. |
| [`Cura-Appointment.spec.ts`](./Cura-Appointment.spec.ts) | CURA Healthcare appointment booking flow. |
| [`example.spec.ts`](./example.spec.ts) | Playwright starter spec checking the docs site title and "Get started" navigation. |

---

## 📂 Section Directories

| # | Directory | Specs | Topics Covered | Notes |
|---|-----------|------:|----------------|-------|
| 01 | [`01_Basics`](./01_Basics) | 2 | Title check (`209.spec.ts`) and test annotations (`210_Test_Annotation.spec.ts`) | [README](./01_Basics/README.md) |
| 02 | [`02_First_Tests`](./02_First_Tests) | 11 | Browser contexts, multi-page handling, manual contexts, context reuse + `Tasks/` | [README](./02_First_Tests/README.md) |
| 03 | [`03_Locators_Commands`](./03_Locators_Commands) | 11 | Navigation, referer, XPath, `getByRole`, CSS, `pressSequentially`, cookies + `Tasks/` | [README](./03_Locators_Commands/README.md) |
| 04 | [`04_Session_Storage`](./04_Session_Storage) | 2 | Capturing and reusing storage state across tests | [README](./04_Session_Storage/README.md) |
| 05 | [`05_Allure-Reports`](./05_Allure-Reports) | 3 | Allure epics, features, stories, steps + `Tasks/` | [README](./05_Allure-Reports/README.md) |
| 06 | [`06_Multiple_Elements`](./06_Multiple_Elements) | 2 | List iteration/filtering (`allInnerTexts`, `first()`) + `Tasks/QA_Form.spec.ts` | [README](./06_Multiple_Elements/README.md) |
| 07 | [`07_WebTables`](./07_WebTables) | 7 | Static & dynamic tables, employee table, native & React-Select dropdowns | [readme](./07_WebTables/readme.md) |
| 08 | [`08_Frames_iFrames`](./08_Frames_iFrames) | 4 | Single, multi, and nested iFrames (`frameLocator`) + `Tasks/` | [README](./08_Frames_iFrames/README.md) |
| 09 | [`09_Keyboard_Hover_Drag_Drop`](./09_Keyboard_Hover_Drag_Drop) | 6 | Keyboard events, hover menus, drag-and-drop (incl. Kanban), right-click + `Tasks/` | [README](./09_Keyboard_Hover_Drag_Drop/README.md) |
| 10 | [`10_JS_Alerts`](./10_JS_Alerts) | 1 | JavaScript `alert()`, `confirm()`, and `prompt()` dialogs | [README](./10_JS_Alerts/README.md) |
| 11 | [`11_Handle_SVG`](./11_Handle_SVG) | 4 | SVG locators, shapes, India map selection + `Tasks/Flipkart_SVG_Task.spec.ts` | [README](./11_Handle_SVG/README.md) |
| 12 | [`12_Shadow_DOMs`](./12_Shadow_DOMs) | 2 | Open & closed shadow roots + `Tasks/Shadow-DOM-Exercise.spec.ts` | [README](./12_Shadow_DOMs/README.md) |
| 13 | [`13_File_Upload`](./13_File_Upload) | 2 | Single & multi-file upload (`setInputFiles`, `Buffer`) + fixtures (`testdata.txt`, `SS1.png`, `SS2.png`) | [README](./13_File_Upload/README.md) |
| 14 | [`14_File_Download`](./14_File_Download) | 1 | Dynamic & static downloads (`waitForEvent('download')`, `saveAs`) + `downloads/` | [README](./14_File_Download/README.md) |
| 15 | [`15_Scroll_to_element`](./15_Scroll_to_element) | 1 | `scrollIntoViewIfNeeded()`, `window.scrollBy()`/`scrollTo()`, lazy loading with `expect.poll()` | [README](./15_Scroll_to_element/README.md) |
| 16 | [`16_Expect_Assertions`](./16_Expect_Assertions) | 2 | Value, locator, soft (`expect.soft()`), negation, URL/title, and state assertions | [README](./16_Expect_Assertions/README.md) |
| 17 | [`17_Hooks`](./17_Hooks) | 4 | Test annotations, `test.step()`, `beforeAll`/`beforeEach`/`afterEach`/`afterAll`, `test.describe.serial()` | [README](./17_Hooks/README.md) |
| 18 | [`18_Data_Driven_Testing`](./18_Data_Driven_Testing) | 4 | Inline array, CSV (`csvReader.ts` + `login-data.csv`), and JSON (`registration-data.json`) DDT | [README](./18_Data_Driven_Testing/README.md) |

> **Note:** `17_Hooks/260_Test_Before_After.spec.ts` writes failure screenshots to `../out/`.

---

## ⚙️ Configuration

Tests are configured via [`playwright.config.ts`](../playwright.config.ts) at the project root. Key settings:

| Setting | Value |
|---------|-------|
| Test directory | `./tests` |
| Browser | Chromium (Desktop Chrome) |
| Parallel execution | Enabled (`fullyParallel: true`) |
| `forbidOnly` | `!!process.env.CI` |
| Retries (CI / local) | `2` / `0` |
| Workers (CI / local) | `1` / default (all cores) |
| Reporters | `html`, `allure-playwright`, `./utils/CustomTTAReporter.ts` |
| Trace collection | `'on'` |
| Screenshots | `'on'` |
| Video | `'on'` (`1280×720`) |
| Headless | `false` |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Installation

```bash
# Install project dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

---

## ▶️ Running Tests

```bash
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/example.spec.ts

# Run a specific module
npx playwright test tests/18_Data_Driven_Testing/

# Run tests in headed mode (see the browser)
npx playwright test --headed

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run tests in debug mode
npx playwright test --debug

# Run against a specific project
npx playwright test --project=chromium
```

---

## 📊 Viewing Reports

Three reporters run automatically after every test execution:

| Reporter | Output Directory | How to View |
|----------|------------------|-------------|
| **Playwright HTML** | `playwright-report/` | `npx playwright show-report` |
| **Allure** | `allure-results/` | `npx allure serve allure-results` |
| **Custom TTA** | `tta-report/` | Open `tta-report/index.html` (history at `tta-report/history.html`) |

---

## 🏷️ Test Annotations Reference

Showcased in [`01_Basics/210_Test_Annotation.spec.ts`](./01_Basics/210_Test_Annotation.spec.ts) and [`17_Hooks/258_Test_Hooks.spec.ts`](./17_Hooks/258_Test_Hooks.spec.ts):

| Annotation | Purpose |
|------------|---------|
| `test.skip()` | Skip a test entirely |
| `test.skip(condition, reason)` | Conditionally skip based on runtime info (e.g., browser) |
| `test.only()` | Run only the marked test(s) |
| `test.fail()` | Mark a test as expected to fail |
| `test.slow()` | Triple the test timeout (also supports conditional form) |
| `test.fixme()` | Mark a broken test as skipped until fixed |

---

## 🔑 Key Concepts Used

- **Navigation & Contexts** — `page.goto()`, referers, multi-context, multi-page, session storage, cookies
- **Locators** — CSS, XPath, `page.locator()`, `getByRole()`, `getByTestId()`, `getByText()`, `frameLocator()`
- **Actions** — `click()`, `fill()`, `selectOption()`, `check()`, `pressSequentially()`, `hover()`, `dragTo()`, right-click
- **Complex Elements** — Multiple elements, static/dynamic web tables, React-Select dropdowns, iFrames, SVG, open/closed Shadow DOMs
- **Dialogs, Files & Scroll** — JS alerts/confirms/prompts, file upload (`setInputFiles` / `Buffer`), file download, scrolling, lazy loading (`expect.poll()`)
- **Assertions** — Value, locator, soft (`expect.soft()`), negation, URL/title, and visibility/enabled/checked checks
- **Hooks & Structure** — `beforeAll`, `beforeEach`, `afterEach`, `afterAll`, `test.step()`, `test.describe.serial()`
- **Data-Driven Testing** — Parameterized suites from inline arrays, CSV (`csvReader.ts`), and JSON files
- **Reporting** — Playwright HTML, Allure annotations, and Custom TTA real-time reporter

---

## 📚 Resources

- [Parent Project README](../README.md)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Test Assertions](https://playwright.dev/docs/test-assertions)
- [Locators Guide](https://playwright.dev/docs/locators)
- [Frames Guide](https://playwright.dev/docs/frames)
- [Test Annotations](https://playwright.dev/docs/test-annotations)
- [Configuration Reference](https://playwright.dev/docs/test-configuration)
