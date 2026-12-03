import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { RESUME_URL, PROFILE_PHOTO } from "../constants/urls.js";
import { contact, skills, experience, education } from "../../user-data/data.js";

// Icons for the scrolling stack strip under the hero (falls back to a generic code icon).
const STACK_ICONS = {
  SQL: "fa-solid fa-database",
  Python: "fa-brands fa-python",
  R: "fa-solid fa-chart-line",
  "Power BI": "fa-solid fa-chart-column",
  Excel: "fa-solid fa-file-excel",
  "React.js": "fa-brands fa-react",
  Cypress: "fa-solid fa-circle-check",
  Airtable: "fa-solid fa-table",
  "Financial Modeling": "fa-solid fa-calculator",
  "Risk Analysis": "fa-solid fa-scale-balanced",
};

const socialIcon = (item) => html`
  <li>
    <a
      href="${item.link}"
      target="_blank"
      rel="noopener noreferrer"
      class="hero-social-link"
      aria-label="${item.label.includes("@") ? "Email" : item.label}"
      title="${item.label.includes("@") ? "Email" : item.label}"
    >
      <i class="${item.icon.replace("fa-solid fa-envelope", "fa-regular fa-envelope")}" aria-hidden="true"></i>
    </a>
  </li>
`;

const stackItem = (name) => html`
  <li class="stack-item">
    <i class="${STACK_ICONS[name] ?? "fa-solid fa-code"}" aria-hidden="true"></i>
    <span>${name}</span>
  </li>
`;

// Shown in the hero's tilted frame when no PROFILE_PHOTO is configured.
const profileCard = () => {
  const [latest] = experience;
  const isCurrent = /present/i.test(latest.duration);
  const rows = [
    { label: isCurrent ? "Currently" : "Latest", value: `${latest.subtitle} · ${latest.title}` },
    { label: "Previously", value: "Leander Chamber of Commerce · ARSoft Solutions · Student-Made Arizona" },
    { label: "Education", value: education[0]?.subtitle ?? "" },
    { label: "Core stack", value: "SQL · Python · R · Power BI" },
  ];
  return html`
    <div class="hero-card">
      <div class="hero-card-top">
        <span class="hero-card-monogram">DG</span>
        <span class="hero-card-status"><span class="hero-card-dot"></span>Open to opportunities</span>
      </div>
      <dl class="hero-card-rows">
        ${rows.map(
          (row) => html`<div class="hero-card-row"><dt>${row.label}</dt><dd>${row.value}</dd></div>`
        )}
      </dl>
    </div>
  `;
};

const heroTemplate = () => html`
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="hero-eyebrow" data-reveal>Data Analyst · Investment Analyst · Finance</p>
      <h1 class="hero-title" data-reveal>
        Hey, I'm <span class="highlight">Deeksha</span>.
      </h1>
      <p class="hero-description" data-reveal>
        I turn messy data into clear investment and business decisions. Statistics and Data
        Science student at the University of Arizona, with hands-on experience in startup due
        diligence, financial modeling, risk analysis, and Power BI dashboards.
      </p>
      <div class="hero-cta-row" data-reveal>
        <a class="btn btn-dark ripple" href="#experience">
          View my work <span class="btn-arrow" aria-hidden="true">→</span>
        </a>
        <a class="text-link" href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">
          Download resume <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul class="hero-socials" data-reveal aria-label="Social links">
        ${contact.map((item) => socialIcon(item))}
      </ul>
      <p class="hero-resume-updated" data-reveal>Resume updated Dec 2026</p>
    </div>

    <div class="hero-visual" data-reveal>
      <div class="hero-photo-frame">
        ${PROFILE_PHOTO
          ? html`<img
              class="hero-photo"
              src="${PROFILE_PHOTO}"
              alt="Portrait of Deeksha Reddy Gangumalla"
              width="448"
              height="560"
            />`
          : profileCard()}
      </div>
    </div>
  </div>

  <div class="stack-strip" aria-label="Tech stack">
    <div class="stack-track">
      <ul class="stack-list">${skills.map((name) => stackItem(name))}</ul>
      <ul class="stack-list" aria-hidden="true">${skills.map((name) => stackItem(name))}</ul>
    </div>
  </div>
`;

export function mountHero() {
  return mount("hero", heroTemplate());
}
