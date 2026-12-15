# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite. It calculates the estimated monthly instalment, total interest, and total repayment from the loan amount, annual interest rate, and tenure.

## Features

- Live EMI calculation using the standard reducing-balance formula.
- Input validation for amount, annual interest rate, and tenure.
- Supports a 0% interest rate.
- Principal-versus-interest payment breakdown.
- Responsive layout for desktop and mobile.
- Reset to sample values.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Calculation

For a monthly interest rate `r`, principal `P`, and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is 0%, EMI is `P / n`.

> This calculator provides an estimate and does not include lender fees, insurance, taxes, or other charges.

## Share it

- **GitHub:** Create a new repository, then run `git init`, `git add .`, `git commit -m "Build React loan EMI calculator"`, and push to your GitHub repository.
- **CodeSandbox:** Create a new Vite + React sandbox and upload these project files, or import the GitHub repository after pushing it.
