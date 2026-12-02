# Loan EMI Calculator

A small React component that calculates the monthly EMI and total interest for a loan.

**Live demo:** _add your CodeSandbox / Vercel link here_

## Run locally

```bash
npm install
npm run dev     # start the dev server
npm test        # check the EMI formula
npm run build   # production build
```

## What it does

- Inputs: loan amount, annual interest rate, and tenure (switch between years and months).
- Outputs: monthly EMI, total interest, total payable, and a bar showing the principal vs interest split.
- Results update as you type, and only show when every input is valid.

## How it works

EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)

- `P` is the loan amount, `r` is the monthly rate (annual rate ÷ 12 ÷ 100), `n` is the number of months.
- Total payable = EMI × n. Total interest = total payable − P.
- A 0% rate would divide by zero, so that case uses P ÷ n instead.

## Validation

| Field  | Rule                                         |
| ------ | -------------------------------------------- |
| Amount | Number between ₹10,000 and ₹10 crore         |
| Rate   | Number between 1% and 40% per year           |
| Tenure | Whole months, from 1 to 360 (30 years)       |

Errors appear after you leave a field, so people aren't scolded mid-typing. Non-numeric input, blanks, and negatives are rejected. Commas are accepted (`10,00,000`).

## Structure

- `src/emi.js`: pure calculation and parsing logic, no React.
- `src/emi.test.js`: checks against a known example (₹10,00,000 at 10% for 5 years gives about ₹21,247 per month).
- `src/EMICalculator.jsx`: the component. Drop it into any React app with `import EMICalculator from "./EMICalculator"`.

## Decisions and trade-offs

- Text inputs with `inputMode="decimal"` instead of `type="number"`, to avoid scroll-wheel changes and inconsistent browser behaviour, and to allow comma-separated amounts.
- Validation limits are my assumptions for a typical retail loan and live in one place (`LIMITS` in `emi.js`).
- Accessibility: labelled inputs, `aria-invalid` and `role="alert"` on errors, visible focus, results announced via `aria-live`.
- Not included: an amortisation schedule, which would be the natural next step.
