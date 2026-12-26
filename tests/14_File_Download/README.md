# 14 — File Download

Capture and save dynamic and static file downloads using Playwright's `download` event and `Promise.all()`.

---

## 🎯 Learning Objectives

- Synchronize download trigger clicks with `page.waitForEvent('download')` inside `Promise.all()`.
- Validate filenames using `download.suggestedFilename()`.
- Persist downloaded files reliably with `download.saveAs()` and `path.join(__dirname, ...)`.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 254 | [`254_File-Download.spec.ts`](./254_File-Download.spec.ts) | Dynamic text download (`tta-notes.txt`) and static file download (`suggestedFilename()`) |

### Output Directory

| Directory | Contents |
|-----------|----------|
| [`downloads/`](./downloads) | Saved downloads: `sample-download.txt`, `tta-notes.txt` |

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **`Promise.all([waitForEvent('download'), click()])`** | Register download listener before triggering the download to avoid race conditions |
| **`download.suggestedFilename()`** | Read the filename suggested by the server |
| **`download.saveAs(path)`** | Save the downloaded file to a chosen path |
| **`beforeEach` / `afterEach`** | Navigate before each test and close the page after |

---

## 🌐 Target Site

- [TTA — Upload & Download Widget](https://app.thetestingacademy.com/playwright/widgets/upload-download)

---

## ▶️ Run the Tests

```bash
# Run all tests in this module
npx playwright test tests/14_File_Download/

# Run in headed mode
npx playwright test tests/14_File_Download/ --headed
```
