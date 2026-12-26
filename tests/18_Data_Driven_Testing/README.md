# 18 — Data-Driven Testing (DDT)

Generate parameterized Playwright tests dynamically from **inline arrays**, **CSV files**, and **JSON files**.

---

## 🎯 Learning Objectives

- Loop over an array of test cases to dynamically register `test(...)` entries.
- Read external CSV data with a custom Node.js helper (`csvReader.ts`).
- Import JSON test fixtures directly in TypeScript (`resolveJsonModule: true` in `tsconfig.json`).
- Branch assertions between expected pass and expected error states using `shouldPass` flags.
- Combine DDT with `beforeEach` and `afterEach` hooks for clean navigation and logging.

---

## 📁 Test Files

| # | File | Topic |
|---|------|-------|
| 262 | [`262_DDT.spec.ts`](./262_DDT.spec.ts) | Login tests generated from an inline object array |
| 263 | [`263_DDT_CSV.spec.ts`](./263_DDT_CSV.spec.ts) | Login tests driven by `login-data.csv` via `csvReader.ts` |
| 264 | [`264_DDT_CSV.spec.ts`](./264_DDT_CSV.spec.ts) | CSV-driven login tests with `beforeEach`/`afterEach` hooks and `shouldPass` error/success branching |
| 265 | [`265_DDT_JSON.spec.ts`](./265_DDT_JSON.spec.ts) | Login tests driven by `registration-data.json` with `shouldPass` branching |

### Supporting Files

| File | Purpose |
|------|---------|
| [`csvReader.ts`](./csvReader.ts) | Reads and parses a CSV file into `TestDataRow[]` objects |
| [`login-data.csv`](./login-data.csv) | 7 login scenarios (valid, invalid password, empty fields, locked account, special chars, SQL injection) |
| [`registration-data.json`](./registration-data.json) | 5 registration scenarios (valid, password mismatch, weak password, duplicate email, invalid email format) |

> **Known Quirks:**
> - In `csvReader.ts`, the loop starts at `i = 0` instead of `i = 1`, so the CSV header row is currently included in the returned array.
> - In `265_DDT_JSON.spec.ts`, the `test.describe` title still reads `'DDT Using CSV'` even though data is imported from `registration-data.json`.

---

## 🔑 Key Playwright Concepts

| Concept | Usage |
|---------|-------|
| **Dynamic `test()` registration** | `for (const data of dataset) { test(\`...\`, async ({ page }) => { ... }); }` |
| **CSV parsing (`fs` + `path`)** | Load rows with `readCSV(path.join(__dirname, 'login-data.csv'))` |
| **Direct JSON import** | `import loginData from './registration-data.json'` (requires `resolveJsonModule: true`) |
| **Conditional assertions** | Verify navigation on `shouldPass`, or assert `expectedError` visibility otherwise |
| **Fallback locator chaining** | Combine locators using `.or()` (`262`, `263`) |

---

## 🌐 Target Site

- [TTA — Multiple Element Filter (Login)](https://app.thetestingacademy.com/playwright/multiple_element_filter)

---

## ▶️ Run the Tests

```bash
# Run all DDT tests
npx playwright test tests/18_Data_Driven_Testing/

# Run JSON DDT spec only
npx playwright test tests/18_Data_Driven_Testing/265_DDT_JSON.spec.ts
```
