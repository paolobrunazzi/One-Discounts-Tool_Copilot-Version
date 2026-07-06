import { mountTopBar } from "./nav.js";
import { applyI18n } from "./i18n.js";
import { pct } from "./utils.js";
import { COUNTRIES } from "./financial-discount.js";

await mountTopBar("matrix");
const app = document.getElementById("app");

const state = {
  seller:"IT", buyer:"FR",
  riskSpread:1.0, finSpread:0.5,
  mode:"ideal",
  bias: 50,
  payTermsRows:[30,45,60,75,90,120,150,180],
  earlyCols:[10,20,30,45,60,75,90,120],
};
function cellValue(pt, ed){
  const days = Math.max(0, pt-ed);
  const sb = COUNTRIES[state.seller].base, bb = COUNTRIES[state.buyer].base;
  const seller = (sb + state.finSpread + state.riskSpread) * (days/365);
  const client = (bb + state.finSpread + state.riskSpread) * (days/365);
  if (state.mode==="seller") return seller;
  if (state.mode==="client") return client;
  return seller + (client-seller) * (state.bias/100);
}
function render(){
  app.innerHTML = `
    <div class="card"><h1 data-i18n="matrix"></h1></div>
    <div class="card">
      <div class="grid" style="grid-template-columns:repeat(4,1fr)">
        <div class="field"><label data-i18n="sellerCountry"></label>
          <select id="seller">${Object.entries(COUNTRIES).map(([k,v])=>`<option value="${k}" ${k===state.seller?'selected':''}>${v.name}</option>`).join("")}</select></div>
        <div class="field"><label data-i18n="buyerCountry"></label>
          <select id="buyer">${Object.entries(COUNTRIES).map(([k,v])=>`<option value="${k}" ${k===state.buyer?'selected':''}>${v.name}</option>`).join("")}</select></div>
        <div class="field"><label data-i18n="riskSpread"></label>
          <input type="number" id="rs" step="0.1" value="${state.riskSpread}">
          <div class="hint" data-i18n="recommendedRange"></div><div class="hint">0.5% - 2.5%</div></div>
        <div class="field"><label data-i18n="finSpread"></label>
          <input type="number" id="fs" step="0.1" value="${state.finSpread}">
          <div class="hint" data-i18n="recommendedRange"></div><div class="hint">0.2% - 1.5%</div></div>
      </div>
      <div class="row" style="margin-top:12px">
        <div class="toggle">
          <button class="${state.mode==='ideal'?'active':''}" data-m="ideal" data-i18n="ideal"></button>
          <button class="${state.mode==='seller'?'active':''}" data-m="seller" data-i18n="seller"></button>
          <button class="${state.mode==='client'?'active':''}" data-m="client" data-i18n="client"></button>
        </div>
        ${state.mode==='ideal'?`
        <div class="field" style="flex:1;max-width:320px">
          <label>Bias (Seller <-> Client)</label>
          <input type="range" id="bias" min="0" max="100" step="1" value="${state.bias}">
          <div class="hint">${state.bias}% verso client</div>
        </div>`:""}
      </div>
    </div>

    <div class="card">
      <div class="table-wrap"><table>
        <thead><tr><th>Payment terms \\ Early days</th>${state.earlyCols.map(c=>`<th>${c}</th>`).join("")}</tr></thead>
        <tbody>
          ${state.payTermsRows.map(r=>`<tr>
            <td><b>${r}</b></td>
            ${state.earlyCols.map(c=>{
              const v = cellValue(r,c);
              const disabled = c>=r;
              return `<td style="${disabled?'color:var(--muted)':''}">${disabled?'-':pct(v,3)}</td>`;
            }).join("")}
          </tr>`).join("")}
        </tbody>
      </table></div>
    </div>
  `;
  attach();
  applyI18n();
}
function attach(){
  document.getElementById("seller").onchange = e=>{state.seller=e.target.value;render()};
  document.getElementById("buyer").onchange  = e=>{state.buyer=e.target.value;render()};
  document.getElementById("rs").oninput = e=>{state.riskSpread=+e.target.value;render()};
  document.getElementById("fs").oninput = e=>{state.finSpread=+e.target.value;render()};
  document.querySelectorAll(".toggle button[data-m]").forEach(b=>b.onclick=()=>{state.mode=b.dataset.m;render()});
  const bias=document.getElementById("bias"); if(bias) bias.oninput=e=>{state.bias=+e.target.value;render()};
}
render();
