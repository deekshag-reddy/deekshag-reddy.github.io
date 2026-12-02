# Deeksha Reddy Gangumalla | Portfolio

Personal portfolio site showcasing my work in data analysis, investment analysis, and financial modeling.

**Live:** [deekshag-reddy.github.io](https://deekshag-reddy.github.io)

## About Me

I'm a Statistics and Data Science student at the University of Arizona (BS, May 2027, minor in Entrepreneurship and Innovation). I work at the intersection of data, finance, and strategy: due diligence and risk analysis for startup investments, business intelligence dashboards, and R-based quantitative research.

## Featured Projects

| Project | Description | Tech |
| ------- | ----------- | ---- |
| [fintrackr](https://github.com/deekshag-reddy/fintrackr) | R package for personal finance analysis: budgeting, transaction analysis, investment growth modeling, debt repayment projections, and visualization | R |
| [covid-factor-structural-break](https://github.com/deekshag-reddy/covid-factor-structural-break) | Tests whether COVID-19 caused a structural break in equity factor-return relationships using Fama-French factors (2010-2025) | R, ANCOVA, F-tests |

## Skills

`SQL` `Python` `R` `Power BI` `Excel` `React.js` `Cypress` `Airtable` `Financial Modeling` `Risk Analysis`

## About This Site

A zero-build, data-driven portfolio built with vanilla JavaScript ES modules, [lit-html](https://lit.dev/docs/libraries/standalone-templates/), and hand-written CSS. All content lives in a single file, `user-data/data.js`. Hosted on GitHub Pages.

This site is a fork of [vinaysomawat/vinaysomawat.github.io](https://github.com/vinaysomawat/vinaysomawat.github.io). Thanks to Vinay Somawat for the template. I customized the content, data sources, and configuration for my own use.

## Run Locally

The site uses ES modules and external APIs, so it must be served over HTTP (opening `index.html` directly will not work).

```bash
git clone https://github.com/deekshag-reddy/deekshag-reddy.github.io.git
cd deekshag-reddy.github.io
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Customizing

| What | Where |
| ---- | ----- |
| Bio, skills, experience, education, contact | `user-data/data.js` |
| GitHub / Medium usernames | `src/constants/urls.js` |
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Pinned repos shown on the site | GitHub profile → Customize your pins |

## Contact

- Email: gangumalladeeksha@gmail.com
- GitHub: [@deekshag-reddy](https://github.com/deekshag-reddy)

## License

See [LICENSE](LICENSE). The original template's license terms apply to the template code.
