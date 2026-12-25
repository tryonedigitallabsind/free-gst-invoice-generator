<p align="center"><img src="logo.png" alt="Tryone Digital Labs" width="220"></p>

# Free GST Invoice Generator

Make a GST tax invoice in the browser, then print it or save it as PDF.

**Live tool:** https://tryonedigitallabsind.github.io/free-gst-invoice-generator/

[![CI](https://github.com/tryonedigitallabsind/free-gst-invoice-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/tryonedigitallabsind/free-gst-invoice-generator/actions) ![license](https://img.shields.io/badge/license-MIT-green)

![Desktop screenshot](docs/screenshot-desktop.png)

## Features

- CGST + SGST (UTGST in union territories without a legislature) or IGST, chosen from the two states
- GST rates 0, 0.25, 3, 5, 18 and 40 percent, plus 12 and 28 marked as old rates for past invoices
- Per-item discount, round off and amount in words (lakh, crore)
- GSTIN format and check-digit warning
- Save an invoice as a file and open it again, export items as CSV
- Seller details remembered on your device

## Privacy

Everything runs in your browser. No sign-up, no tracking and no server: what you type is not uploaded. A Content Security Policy blocks the page from making network connections.

## Known limitations

- It does not file returns, create e-invoices (IRN) or e-way bills.
- The GSTIN check does not confirm that a number is registered.
- Pick the correct rate and place of supply yourself, or ask your accountant. Exports, SEZ, reverse charge and cess are not handled.
- Invoice numbers are not tracked for you.

## Run it yourself

No build step. Download the repository and open `index.html`, or host the folder on any static web host.

## Develop

```bash
npm install
npm test                                  # unit tests
npx playwright install chromium && npm run e2e   # browser tests
```

`core.js` holds the logic, `app.js` the page behaviour, `style.css` the design.

## About

Built by [Tryone Digital Labs](https://www.tryonedigitallabsind.com/), Siliguri, West Bengal.

## License

MIT, see [LICENSE](LICENSE).
