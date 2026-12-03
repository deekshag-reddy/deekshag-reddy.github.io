import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { bio, experience } from "../../user-data/data.js";

function yearsOfExperience() {
  const starts = experience
    .map((item) => Date.parse(item.duration.split(/[–-]/)[0].trim()))
    .filter((n) => !Number.isNaN(n));
  if (!starts.length) return null;
  const earliest = Math.min(...starts);
  const years = (Date.now() - earliest) / (365.25 * 24 * 60 * 60 * 1000);
  return Math.floor(years);
}

function buildStats() {
  const years = yearsOfExperience();
  return [
    { value: years ? `${years}+` : "2+", label: "Years of experience in finance & analytics" },
    { value: "$5M", label: "Seed fund I run startup due diligence for" },
    { value: "$249.5M", label: "Local economic activity quantified in Power BI" },
    { value: "86", label: "Member businesses analyzed in my dashboard" },
  ];
}

const statCard = (stat, index) => html`
  <div class="about-stat card" data-reveal style="--reveal-index: ${index}">
    <p class="about-stat-value">${stat.value}</p>
    <p class="about-stat-label">${stat.label}</p>
  </div>
`;

const aboutTemplate = () => html`
  <div class="container about-inner">
    <div class="about-copy">
      <p class="section-eyebrow" data-reveal>About</p>
      <h2 class="section-title" id="about-title" data-reveal>
        Data that holds up under real scrutiny.
      </h2>
      <div class="about-bio" data-reveal>
        ${bio.map((paragraph) => html`<p>${paragraph}</p>`)}
      </div>
    </div>

    <div class="about-stats">
      ${buildStats().map((stat, i) => statCard(stat, i))}
    </div>
  </div>
`;

export function mountAbout() {
  return mount("about", aboutTemplate());
}
