export const bio = [
  "Hi, I'm Deeksha Reddy Gangumalla, a Statistics and Data Science student at the University of Arizona (BS, May 2027) with a minor in Entrepreneurship and Innovation.",
  "I work where data meets finance and strategy. As an Investment Analyst at Tech Launch Arizona, I run due diligence, risk assessment, and financial modeling for startups in a $5M seed fund. I've also built Power BI dashboards that quantified roughly $249.5M in local economic activity for the Leander Chamber of Commerce.",
  "Outside of work I build R packages and run econometric studies, from personal finance tooling to testing whether COVID-19 caused a structural break in equity factor returns. I'm always looking for roles in analytics, finance, and strategy where I can turn messy data into clear decisions.",
];

export const skills = [
  "SQL",
  "Python",
  "R",
  "Power BI",
  "Excel",
  "React.js",
  "Cypress",
  "Airtable",
  "Financial Modeling",
  "Risk Analysis",
];

export const experience = [
  {
    title: "Investment Analyst",
    duration: "Oct 2024 - Present",
    subtitle: "Tech Launch Arizona, University of Arizona",
    details: [
      "Conduct due diligence, risk assessment, and financial modeling for startup investments within a $5M seed fund, using PitchBook to source market, funding, and comparable-company data",
      "Evaluate market, operational, and credit risks with data-driven frameworks, surfacing key risk indicators that shape investment committee decisions",
      "Partner with private equity firms and investment banks to align funding strategy with market risk profiles, translating quantitative findings into actionable investment theses",
    ],
    tags: ["Due Diligence", "PitchBook", "Risk Analysis"],
    icon: "briefcase",
  },
  {
    title: "Industry Engagement Operations Assistant",
    duration: "Aug 2026 - Present",
    subtitle: "Office of Research & Partnerships, University of Arizona",
    details: [
      "Maintain and improve Airtable CRM data quality by removing duplicate records, standardizing company and contact information, and verifying linked records",
      "Audit engagement data, flag missing or incomplete information, and help prepare reports and dashboards from Airtable data",
      "Research companies, industries, and funding opportunities to prepare internal briefing materials for upcoming engagements",
    ],
    tags: ["Airtable", "Data Quality", "Research"],
    icon: "database",
  },
  {
    title: "Data Analyst Intern",
    duration: "Jun 2026 - Aug 2026",
    subtitle: "Leander Chamber of Commerce & Visitors Center",
    details: [
      "Built a Power BI dashboard across 86 new member businesses in 30+ industry categories, cleaning and structuring membership data in Excel to help leadership prioritize outreach and quantify ~$249.5M in local economic activity",
      "Developed a revenue assumption model applying Texas Comptroller tax rules to estimate ~$1.2M in projected city sales tax revenue, validating assumptions with SizeUp Leander benchmarks",
      "Presented membership and business trend analysis to Chamber leadership to inform local economic development strategy",
    ],
    tags: ["Power BI", "Excel", "Financial Modeling"],
    icon: "chart-line",
  },
  {
    title: "Take Charge Cat Ambassador",
    duration: "Feb 2026 - May 2026",
    subtitle: "University of Arizona",
    details: [
      "Designed and delivered financial literacy workshops on budgeting, credit, and investing for middle school, high school, and college students",
      "Helped organize the Arizona Financial Face Off community event",
    ],
    tags: ["Financial Literacy", "Teaching", "Community"],
    icon: "chalkboard-user",
  },
  {
    title: "Software Engineering Intern",
    duration: "Jun 2025 - Aug 2025",
    subtitle: "ARSoft Solutions, India",
    details: [
      "Built React.js interfaces and Cypress test automation frameworks to improve data visualization workflows and reduce operational risk in front-end processes",
    ],
    tags: ["React.js", "Cypress", "Test Automation"],
    icon: "code",
  },
  {
    title: "Finance & Strategy Manager",
    duration: "Oct 2024 - Dec 2025",
    subtitle: "Student-Made Arizona, University of Arizona",
    details: [
      "Managed financial operations and budgeting, building SQL/Excel-driven business intelligence dashboards that gave leadership actionable insights",
      "Ensured data accuracy, compliance, and risk control across financial reporting processes",
    ],
    tags: ["SQL", "Excel", "Budgeting", "BI"],
    icon: "coins",
  },
];

export const education = [
  {
    title: "The University of Arizona",
    duration: "Expected May 2027",
    subtitle: "BS in Statistics and Data Science, Minor in Entrepreneurship and Innovation",
    details: [],
    tags: ["Statistics", "Data Science", "Entrepreneurship"],
    icon: "graduation-cap",
  },
];

export const projects = [
  {
    title: "fintrackr",
    description:
      "An R package for personal finance analysis: budgeting, transaction analysis, investment growth modeling, debt repayment projections, and financial data visualization.",
    tags: ["R", "Personal Finance", "Data Visualization", "Financial Modeling"],
    repo: "https://github.com/deekshag-reddy/fintrackr",
    demo: "",
    icon: "fa-solid fa-chart-line",
  },
  {
    title: "COVID-19 Factor Structural Break",
    description:
      "Tests whether COVID-19 triggered a structural break in equity factor-return relationships using Fama-French factors and industry portfolios (2010–2025). Built ANCOVA models across Consumer NonDurables, Manufacturing, and Retail to test whether Value, Profitability, and Momentum exposures shifted after March 2020, with diagnostics and F-tests comparing full vs. reduced models.",
    tags: ["R", "ANCOVA", "Fama-French", "Econometrics"],
    repo: "https://github.com/deekshag-reddy/covid-factor-structural-break",
    demo: "",
    icon: "fa-solid fa-chart-area",
  },
];

// Empty for now so the page loads. Add your own interests later,
// using the same shape as the template's original entries.
export const adventures = [];

export const circuits = [];

export const contact = [
  {
    label: "gangumalladeeksha@gmail.com",
    link: "mailto:gangumalladeeksha@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  {
    label: "GitHub",
    link: "https://github.com/deekshag-reddy",
    icon: "fa-brands fa-github",
  },
  // Add your LinkedIn here (replace the URL), then remove the // markers:
  // {
  //   label: "LinkedIn",
  //   link: "https://www.linkedin.com/in/YOUR-LINKEDIN-HANDLE/",
  //   icon: "fa-brands fa-linkedin",
  // },
];

export const footer = [
  {
    label: "copyright-text",
    data: ["Deeksha Reddy Gangumalla · Statistics & Data Science"],
  },
];
