import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { contact } from "../../user-data/data.js";

const contactLink = (item) => html`
  <li>
    <a
      href="${item.link}"
      target="_blank"
      rel="noopener noreferrer"
      class="contact-link"
      aria-label="${item.label}"
    >
      <span class="contact-link-icon"><i class="${item.icon}" aria-hidden="true"></i></span>
      <span class="contact-link-label">${item.label}</span>
      <span class="contact-link-go" aria-hidden="true">→</span>
    </a>
  </li>
`;

const contactTemplate = () => html`
  <div class="container contact-inner" style="grid-template-columns: 1fr;">
    <div class="contact-copy">
      <p class="section-eyebrow" data-reveal>Contact</p>
      <h2 class="section-title" id="contact-title" data-reveal>
        Let's <span class="highlight">connect</span>.
      </h2>
      <p class="section-subtitle" data-reveal>
        Open to internships and roles in analytics, finance, and strategy. The best ways to
        reach me are below.
      </p>
      <ul class="contact-link-list" data-reveal>
        ${contact.map((item) => contactLink(item))}
      </ul>
    </div>
  </div>
`;

export function mountContact() {
  return mount("contact", contactTemplate());
}
