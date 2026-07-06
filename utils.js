import { currentLang, setLang, applyI18n, t } from "./i18n.js";
import { initTheme, toggleTheme } from "./theme.js";

const sections = [
  { key:"discounts",      url:"/pages/discounts-calculator.html" },
  { key:"targetBonus",    url:"/pages/target-bonus.html" },
  { key:"financial",      url:"/pages/financial-discount.html" },
  { key:"matrix",         url:"/pages/financial-matrix.html" },
  { key:"priceExtractor", url:"/pages/price-extractor.html" },
];

export async function mountTopBar(current) {
  initTheme();
  const bar = document.createElement("header");
  bar.className = "topbar";
  bar.innerHTML = `
    <div class="brand"><span class="dot"></span> One Discounts Tool</div>
    <div class="nav-center">
      <button class="icon-btn" id="homeBtn" title="Home" aria-label="Home">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>
        </svg>
      </button>
      <select class="section-select" id="sectionSel"></select>
    </div>
    <select class="lang-select" id="langSel">
      <option value="it">IT</option><option value="en">EN</option>
    </select>
    <button class="theme-btn" id="themeBtn" title="Toggle theme">Theme</button>
  `;
  document.body.prepend(bar);

  const sel = bar.querySelector("#sectionSel");
  sections.forEach(s => {
    const o = document.createElement("option");
    o.value = s.url; o.textContent = t(s.key);
    if (current === s.key) o.selected = true;
    sel.appendChild(o);
  });
  sel.addEventListener("change", e => window.location.href = e.target.value);
  bar.querySelector("#homeBtn").onclick = () => window.location.href = "/";
  bar.querySelector("#themeBtn").onclick = toggleTheme;

  const langSel = bar.querySelector("#langSel");
  langSel.value = currentLang();
  langSel.onchange = e => setLang(e.target.value);

  applyI18n();
}
