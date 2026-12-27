# OfferLens · Snigdha Deb

[Compare offers](https://snigdhadeb11.github.io/offerlens/) · [Interactive case study](https://snigdhadeb11.github.io/product-portfolio/offerlens.html) · [Product brief](PRODUCT.md) · [Pilot plan](RESEARCH.md) · [Testing](QA.md)

Compare two or three Indian job offers by annual cash left after the costs you enter. Try the example, change the variable payout, then switch from First year to Following years.

## Example in INR

| Input | Bengaluru | Hyderabad |
| --- | ---: | ---: |
| Fixed annual cash | 10,00,000 | 9,00,000 |
| Target annual variable pay | 2,00,000 | 1,00,000 |
| Monthly expenses | 28,000 | 12,000 |
| Moving costs | 60,000 | 0 |
| First year at full payout | 8,04,000 | 8,56,000 |
| Following years at full payout | 8,64,000 | 8,56,000 |

All figures are fictional. The two city names label example offers. They are not city-wide estimates.

## Calculation

Annual balance = fixed cash + rounded target variable pay at the selected percentage − 12 × monthly expenses. First year adds the joining bonus and subtracts unreimbursed moving costs. The second-place offer needs the annual gap in additional fixed pay to tie. Monthly cost savings round up to a whole rupee.

Assumes twelve months, common payout percentage and unchanged recurring costs. Excludes taxes, benefit valuation, payroll deductions, equity and bonus clawbacks. Results describe the inputs only. Review individual offer terms separately.

## Run

Open index.html directly or serve this directory with a static server. GitHub Pages serves main from the repository root. Vanilla JavaScript, HTML and CSS. Run node test.cjs to verify the pure calculation functions in model.js. No package install or API keys required.

## Privacy

All inputs are processed client-side. Saving is optional and keeps a snapshot in local storage until cleared. Shared browser profiles can expose saved amounts. CSV and print exports stay under your control.
