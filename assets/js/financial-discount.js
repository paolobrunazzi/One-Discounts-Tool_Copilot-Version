import { mountTopBar } from "./nav.js";
import { t, applyI18n } from "./i18n.js";
import { pct, fmt } from "./utils.js";

export const COUNTRIES = {
  IT:{name:"Italy", cur:"EUR", base:3.65, src:"ESTR"},
  FR:{name:"France", cur:"EUR", base:3.65, src:"ESTR"},
  DE:{name:"Germany", cur:"EUR", base:3.65, src:"ESTR"},
  ES:{name:"Spain", cur:"EUR", base:3.65, src:"ESTR"},
  PT:{name:"Portugal", cur:"EUR", base:3.65, src:"ESTR"},
  NL:{name:"Netherlands", cur:"EUR", base:3.65, src:"ESTR"},
  BE:{name:"Belgium", cur:"EUR", base:3.65, src:"ESTR"},
  AT:{name:"Austria", cur:"EUR", base:3.65, src:"ESTR"},
  IE:{name:"Ireland", cur:"EUR", base:3.65, src:"ESTR"},
  GB:{name:"United Kingdom", cur:"GBP", base:5.00, src:"SONIA"},
  CH:{name:"Switzerland", cur:"CHF", base:1.50, src:"SARON"},
  SE:{name:"Sweden", cur:"SEK", base:3.75, src:"SWESTR"},
  DK:{name:"Denmark", cur:"DKK", base:3.60, src:"DESTR"},
  NO:{name:"Norway", cur:"NOK", base:4.50, src:"NOWA"},
  PL:{name:"Poland", cur:"PLN", base:5.75, src:"POLONIA"},
  CZ:{name:"Czech Rep.", cur:"CZK", base:4.50, src:"CZEONIA"},
  HU:{name:"Hungary", cur:"HUF", base:6.75, src:"HUFONIA"},
  RO:{name:"Romania", cur:"RON", base:6.50, src:"ROBOR"},
  TR:{name:"Turkey", cur:"TRY", base:45.00, src:"TRLIBOR"},
  FI:{name:"Finland", cur:"EUR", base:3.65, src:"ESTR"},
  GR:{name:"Greece", cur:"EUR", base:3.65, src:"ESTR"},
};

const state = {
  seller:"IT", buyer:"FR", currency:"EUR",
  payTerms:120, earlyDays:60, directDebit:false,
  riskSpread:1.0, finSpread:0.5,
};

function fxRisk(){
  const buyerCur = COUNTRIES[state.buyer].cur;
  if (state.currency !== COUNTRIES[state.seller].cur) return 0.5;
  if (state.currency !== buyerCur) return 0.3;
  return 0;
}
function computeCore(){
  const sellerBase = COUNTRIES[state.seller].base;
  const buyerBase = COUNTRIES[state.buyer].base;
  const fx = fxRisk();
  const ddAdj = state.directDebit ? -0.3 : 0;
  const days = Math.max(0, state.payTerms - state.earlyDays);
  const sellerRate = (sellerBase + state.finSpread + state.riskSpread + ddAdj) / 100;
  const sellerMin = sellerRate * (days/365) * 100;
  const clientRate = (buyerBase + state.finSpread + state.riskSpread + fx + ddAdj) / 100;
  const clientMax = clientRate * (days/365) * 100;
  const suggested = (sellerMin + clientMax) / 2;
  return { sellerMin, clientMax, suggested, days, fx, sellerBase, buyerBase };
}

const app = document.getElementById("app");
await mountTopBar("financial");

function render(){
  const c = computeCore();
  const range = Math.abs(c.clientMax - c.sellerMin);

  app.innerHTML = `
    <div class="card"><h1 data-i18n="financial"></h1>
      <small>Early payment discount simulator - Europe + Turkey. <a href="/pages/financial-matrix.html">Matrix</a></small>
    </div>

    <div class="card">
      <div class="grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="field"><label data-i18n="sellerCountry"></label>
          <select id="seller">${Object.entries(COUNTRIES).map(([k,v])=>`<option value="${k}" ${k===state.seller?'selected':''}>${v.name}</option>`).join("")}</select>
        </div>
        <div class="field"><label data-i18n="buyerCountry"></label>
          <select id="buyer">${Object.entries(COUNTRIES).map(([k,v])=>`<option value="${k}" ${k===state.buyer?'selected':''}>${v.name}</option>`).join("")}</select>
        </div>
        <div class="field"><label data-i18n="currency"></label>
          <select id="cur">
            ${["EUR","USD","GBP","CHF","SEK","DKK","NOK","PLN","CZK","HUF","RON","TRY"].map(c=>`<option ${c===state.currency?'selected':''}>${c}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label data-i18n="payTerms"></label><input type="number" id="pt" value="${state.payTerms}"></div>
        <div class="field"><label data-i18n="earlyDays"></label><input type="number" id="ed" value="${state.earlyDays}"></div>
        <div class="field"><label data-i18n="directDebit"></label>
          <select id="dd"><option value="0" ${!state.directDebit?'selected':''}>No</option><option value="1" ${state.directDebit?'selected':''}>Yes</option></select>
        </div>
        <div class="field"><label data-i18n="riskSpread"></label>
          <input type="number" id="rs" step="0.1" value="${state.riskSpread}">
          <div class="hint" data-i18n="recommendedRange"></div><div class="hint">0.5% - 2.5%</div>
        </div>
        <div class="field"><label data-i18n="finSpread"></label>
          <input type="number" id="fs" step="0.1" value="${state.finSpread}">
          <div class="hint" data-i18n="recommendedRange"></div><div class="hint">0.2% - 1.5%</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="grid" style="grid-template-columns:repeat(4,1fr)">
        <div class="recap" style="margin:0;flex-direction:column"><span class="lbl" data-i18n="sellerMin"></span><span class="val">${pct(c.sellerMin,3)}</span></div>
        <div class="recap" style="margin:0;flex-direction:column"><span class="lbl" data-i18n="clientMax"></span><span class="val">${pct(c.clientMax,3)}</span></div>
        <div class="recap" style="margin:0;flex-direction:column"><span class="lbl" data-i18n="suggestedD"></span><span class="val" style="color:var(--accent)">${pct(c.suggested,3)}</span></div>
        <div class="recap" style="margin:0;flex-direction:column"><span class="lbl" data-i18n="negZone"></span><span class="val">${pct(range,3)}</span></div>
      </div>
    </div>

    <div class="card">
      <h2 data-i18n="formula"></h2>
      <pre style="background:var(--surface-2);padding:12px;border-radius:8px;overflow:auto;font-size:12px">
Discount % = (Base rate + Financing spread + Risk spread + FX + DD adj) x (days / 365)

Seller side  -> uses seller local risk-free rate (${COUNTRIES[state.seller].src})
Client side  -> uses client local risk-free rate (${COUNTRIES[state.buyer].src}) + FX if invoice currency != client currency
Days         = payment terms - early payment days
      </pre>

      <h2 data-i18n="calc"></h2>
      <table><tbody>
        <tr><td>Seller: (${c.sellerBase}% + ${state.finSpread}% + ${state.riskSpread}%${state.directDebit?" - 0.3%":""}) x ${c.days}/365</td><td><b>${pct(c.sellerMin,3)}</b></td></tr>
        <tr><td>Client: (${c.buyerBase}% + ${state.finSpread}% + ${state.riskSpread}% + FX ${c.fx}%${state.directDebit?" - 0.3%":""}) x ${c.days}/365</td><td><b>${pct(c.clientMax,3)}</b></td></tr>
        <tr class="highlight"><td>Suggested (midpoint)</td><td>${pct(c.suggested,3)}</td></tr>
      </tbody></table>

      <h2 style="margin-top:16px" data-i18n="variables"></h2>
      <table><tbody>
        <tr><td>Base rate seller (${COUNTRIES[state.seller].src})</td><td>${pct(c.sellerBase,2)}</td></tr>
        <tr><td>Base rate client (${COUNTRIES[state.buyer].src})</td><td>${pct(c.buyerBase,2)}</td></tr>
        <tr><td data-i18n="finSpread"></td><td>${pct(state.finSpread,2)}</td></tr>
        <tr><td data-i18n="riskSpread"></td><td>${pct(state.riskSpread,2)}</td></tr>
        <tr><td>FX risk</td><td>${pct(c.fx,2)}</td></tr>
        <tr><td>Early days</td><td>${c.days}</td></tr>
        <tr><td data-i18n="directDebit"></td><td>${state.directDebit?'Yes (-0.3%)':'No'}</td></tr>
        <tr><td>Source</td><td>${COUNTRIES[state.seller].src} / ${COUNTRIES[state.buyer].src}</td></tr>
      </tbody></table>
    </div>

    <div class="card">
      <h2 data-i18n="explanation"></h2>
      <ul style="line-height:1.7">
        <li><b data-i18n="negZone"></b>: intervallo tra minimo del venditore e massimo del cliente entro cui negoziare.</li>
        <li><b data-i18n="sellerMin"></b>: sconto minimo che copre il costo del capitale e il risparmio da rischio credito del venditore.</li>
        <li><b data-i18n="clientMax"></b>: sconto oltre il quale al cliente non conviene piu pagare in anticipo.</li>
        <li><b data-i18n="riskSpread"></b>: premio per rischio insolvenza / controparte.</li>
        <li><b data-i18n="finSpread"></b>: spread sopra il tasso base che riflette il costo di raccolta.</li>
        <li><b>FX risk</b>: rischio cambio se la valuta di fattura e' diversa dalla valuta locale del pagante.</li>
        <li><b data-i18n="directDebit"></b>: RID/SDD riduce il rischio credito -> riduzione dello spread.</li>
      </ul>
    </div>
  `;
  attach();
  applyI18n();
}
function attach(){
  const bind = (id,key,num=true)=>{const el=document.getElementById(id);if(!el)return;
    el.oninput = e => { state[key] = num ? (+e.target.value||0) : e.target.value; render(); };
    el.onchange = el.oninput;
  };
  bind("seller","seller",false);
  bind("buyer","buyer",false);
  bind("cur","currency",false);
  bind("pt","payTerms");
  bind("ed","earlyDays");
  bind("rs","riskSpread");
  bind("fs","finSpread");
  document.getElementById("dd").onchange = e => { state.directDebit = e.target.value==="1"; render(); };
}
render();
