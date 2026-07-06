import { mountTopBar } from "./nav.js";
import { t, applyI18n } from "./i18n.js";
import { fmt, money, pct, uid, clamp } from "./utils.js";

await mountTopBar("discounts");
const app = document.getElementById("app");

const VAT_TABLE = { IT:22, FR:20, DE:19, ES:21, PT:23, NL:21, BE:21, GB:20, CH:8.1, TR:20, AT:20, IE:23, PL:23, SE:25, DK:25, FI:25.5 };

const state = {
  wh: 100, cost: 30, srp: 200,
  vatCountry:"IT", vat: 22,
  steps: [
    { id:uid(), type:"commercial", name:"Commercial Discount", pct:10, val:null },
    { id:uid(), type:"tb", name:"Target Bonus Discount", pct:3, val:null },
  ],
  whsSlider: 0, retSlider: 0,
  view: "table"
};

const stepOptions = ["commercial","promo","trade","tb","fin","other"];
const stepLabel = k => ({commercial:"Commercial Discount",promo:"Promo Discount",trade:"Trade Discount",tb:"Target Bonus Discount",fin:"Financial Discount",other:"Other"}[k]);

function computeNet(wh, steps){
  let running = wh, breakdown = [];
  steps.forEach(s=>{
    const p = s.pct ?? 0;
    const v = wh * p / 100;
    running -= v;
    breakdown.push({...s, absVal:v, running});
  });
  return { net:running, breakdown };
}

function render(){
  const { net, breakdown } = computeNet(state.wh, state.steps);
  const totDisc = state.wh - net;
  const totPct = state.wh ? (totDisc/state.wh*100) : 0;

  const whsNet = state.wh * (1 - state.whsSlider/100);
  const retailPriceIncl = state.srp * (1 - state.retSlider/100);
  const retailPriceExcl = retailPriceIncl / (1 + state.vat/100);
  const myMargin = whsNet - state.cost;
  const myMarginPct = whsNet ? (myMargin/whsNet*100) : 0;
  const retMargin = retailPriceExcl - whsNet;
  const retMarginPct = retailPriceExcl ? (retMargin/retailPriceExcl*100) : 0;

  app.innerHTML = `
    <div class="card"><h1 data-i18n="discounts"></h1></div>

    <div class="recap">
      <div class="kpi"><span class="lbl" data-i18n="whPrice"></span><span class="val">${money(state.wh)}</span></div>
      <div class="kpi"><span class="lbl" data-i18n="totalDiscount"></span><span class="val">${money(totDisc)} - ${pct(totPct)}</span></div>
      <div class="kpi"><span class="lbl" data-i18n="netFinal"></span><span class="val">${money(net)}</span></div>
    </div>

    <div class="card">
      <h2>Inputs</h2>
      <div class="grid" style="grid-template-columns:repeat(4,1fr)">
        <div class="field"><label data-i18n="whPrice"></label><input type="number" id="wh" value="${state.wh}"></div>
        <div class="field"><label data-i18n="productCost"></label><input type="number" id="cost" value="${state.cost}"></div>
        <div class="field"><label data-i18n="srp"></label><input type="number" id="srp" value="${state.srp}"></div>
        <div class="field"><label data-i18n="vat"></label>
          <div class="row" style="gap:6px">
            <select id="vatC">${Object.keys(VAT_TABLE).map(k=>`<option ${k===state.vatCountry?'selected':''}>${k}</option>`).join("")}</select>
            <input type="number" id="vat" value="${state.vat}" style="width:80px" step="0.1">
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <h2>Discount Steps</h2>
      <div id="steps">${state.steps.map(s=>renderStep(s)).join("")}</div>
      <button class="btn subtle" id="addStep" data-i18n="addStep" style="margin-top:10px"></button>
    </div>

    <div class="card">
      <h2 data-i18n="marginSim"></h2>
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:24px">
        <div>
          <div class="field"><label data-i18n="whsDisc"></label>
            <input type="range" id="whsR" min="0" max="80" step="0.5" value="${state.whsSlider}">
            <input type="number" id="whsN" value="${state.whsSlider}" step="0.5">
          </div>
        </div>
        <div>
          <div class="field"><label data-i18n="retDisc"></label>
            <input type="range" id="retR" min="0" max="80" step="0.5" value="${state.retSlider}">
            <input type="number" id="retN" value="${state.retSlider}" step="0.5">
          </div>
        </div>
      </div>
      <table style="margin-top:14px">
        <thead><tr><th>KPI</th><th>Value</th><th>%</th></tr></thead>
        <tbody>
          <tr><td data-i18n="myMargin"></td><td>${money(myMargin)}</td><td>${pct(myMarginPct)}</td></tr>
          <tr><td data-i18n="retailerMargin"></td><td>${money(retMargin)}</td><td>${pct(retMarginPct)}</td></tr>
        </tbody>
      </table>
      <button class="btn subtle" id="reset" style="margin-top:10px" data-i18n="reset"></button>
    </div>

    <div class="card">
      <div class="row"><h2 data-i18n="waterfall"></h2><div class="spacer"></div>
        <div class="toggle">
          <button data-view="table" class="${state.view==='table'?'active':''}" data-i18n="table"></button>
          <button data-view="chart" class="${state.view==='chart'?'active':''}" data-i18n="chart"></button>
        </div>
      </div>

      <h3 style="margin-top:16px" data-i18n="retailerWf"></h3>
      ${state.view==='table' ? retailerTable(retailPriceIncl,retailPriceExcl,whsNet,retMargin) : retailerChart(retailPriceIncl,retailPriceExcl,whsNet,retMargin)}

      <h3 style="margin-top:16px" data-i18n="companyWf"></h3>
      ${state.view==='table' ? companyTable(breakdown,net) : companyChart(breakdown,net)}
    </div>
  `;
  attach();
  applyI18n();
}

function renderStep(s){
  return `<div class="step" data-id="${s.id}">
    <select class="type">
      ${stepOptions.map(o=>`<option value="${o}" ${o===s.type?'selected':''}>${stepLabel(o)}</option>`).join("")}
    </select>
    <input class="name" type="text" value="${s.name}" placeholder="Custom name">
    <div class="field"><label>%</label><input class="pctI" type="number" step="0.1" value="${s.pct??''}"></div>
    <div class="field"><label>Value</label><input class="valI" type="number" step="0.01" value="${((state.wh*(s.pct||0)/100)).toFixed(2)}"></div>
    <div class="field"><label>Running</label><input value="" readonly class="run"></div>
    <button class="remove-btn" title="Remove">x</button>
  </div>`;
}
function retailerTable(inc,exc,whs,marg){
  return `<table><thead><tr><th>Step</th><th>Value</th></tr></thead><tbody>
    <tr><td data-i18n="srp"></td><td>${money(state.srp)}</td></tr>
    <tr><td>Retail Discount</td><td>-${money(state.srp-inc)} (${pct(state.retSlider)})</td></tr>
    <tr><td>Retail net (incl. VAT)</td><td>${money(inc)}</td></tr>
    <tr><td data-i18n="vat"></td><td>-${money(inc-exc)} (${pct(state.vat)})</td></tr>
    <tr><td>Retail net (excl. VAT)</td><td>${money(exc)}</td></tr>
    <tr><td>WHS Net Price</td><td>${money(whs)}</td></tr>
    <tr class="highlight"><td data-i18n="retailerMargin"></td><td>${money(marg)}</td></tr>
  </tbody></table>`;
}
function companyTable(bd,net){
  return `<table><thead><tr><th>Step</th><th>%</th><th>Value</th><th>Running</th></tr></thead><tbody>
    <tr><td data-i18n="whPrice"></td><td>-</td><td>-</td><td>${money(state.wh)}</td></tr>
    ${bd.map(s=>`<tr><td>${s.name}</td><td>${pct(s.pct)}</td><td>-${money(s.absVal)}</td><td>${money(s.running)}</td></tr>`).join("")}
    <tr><td>Product cost</td><td>-</td><td>${money(state.cost)}</td><td>${money(net-state.cost)}</td></tr>
    <tr class="highlight"><td>Company margin</td><td>${pct(net?((net-state.cost)/net*100):0)}</td><td colspan="2">${money(net-state.cost)}</td></tr>
  </tbody></table>`;
}
function bar(label,val,max,cls=""){
  const h = max ? Math.max(4, Math.abs(val)/max*220) : 4;
  return `<div class="wf-bar ${cls}"><span class="val">${money(val)}</span><div class="bar" style="height:${h}px"></div><span class="lbl">${label}</span></div>`;
}
function retailerChart(inc,exc,whs,marg){
  const items=[["SRP",state.srp,""],[`Retail disc (${pct(state.retSlider)})`,state.srp-inc,"neg"],[`VAT`,inc-exc,"neg"],["WHS Net",whs,""],["Retailer margin",marg,"total"]];
  const max=Math.max(...items.map(x=>Math.abs(x[1])));
  return `<div class="wf-chart">${items.map(x=>bar(x[0],x[1],max,x[2])).join("")}</div>`;
}
function companyChart(bd,net){
  const items=[["WH",state.wh,""]].concat(bd.map(s=>[`${s.name} (${pct(s.pct)})`,s.absVal,"neg"])).concat([["Net",net,""],["Cost",state.cost,"neg"],["Margin",net-state.cost,"total"]]);
  const max=Math.max(...items.map(x=>Math.abs(x[1])));
  return `<div class="wf-chart">${items.map(x=>bar(x[0],x[1],max,x[2])).join("")}</div>`;
}

function attach(){
  const on = (id,ev,fn)=>{const el=document.getElementById(id);if(el)el.addEventListener(ev,fn)};
  on("wh","input",e=>{state.wh=+e.target.value||0;render()});
  on("cost","input",e=>{state.cost=+e.target.value||0;render()});
  on("srp","input",e=>{state.srp=+e.target.value||0;render()});
  on("vat","input",e=>{state.vat=+e.target.value||0;render()});
  on("vatC","change",e=>{state.vatCountry=e.target.value;state.vat=VAT_TABLE[e.target.value];render()});

  document.querySelectorAll(".step").forEach(row=>{
    const id = row.dataset.id;
    const s = state.steps.find(x=>x.id===id);
    row.querySelector(".type").onchange = e => { s.type=e.target.value; s.name=stepLabel(e.target.value); render(); };
    row.querySelector(".name").oninput = e => s.name = e.target.value;
    row.querySelector(".pctI").oninput = e => { s.pct = +e.target.value; render(); };
    row.querySelector(".valI").oninput = e => {
      const v = +e.target.value; s.pct = state.wh? (v/state.wh*100):0; render();
    };
    row.querySelector(".remove-btn").onclick = ()=> { state.steps = state.steps.filter(x=>x.id!==id); render(); };
  });

  on("addStep","click",()=>{state.steps.push({id:uid(),type:"commercial",name:"Commercial Discount",pct:0,val:0});render()});
  const syncS = (rId,nId,key,mx=80)=>{const r=document.getElementById(rId),n=document.getElementById(nId);
    if(!r||!n)return;
    r.oninput=e=>{state[key]=clamp(+e.target.value,0,mx);render()};
    n.oninput=e=>{state[key]=clamp(+e.target.value,0,mx);render()};
  };
  syncS("whsR","whsN","whsSlider");
  syncS("retR","retN","retSlider");
  on("reset","click",()=>{state.whsSlider=0;state.retSlider=0;render()});
  document.querySelectorAll(".toggle button[data-view]").forEach(b=>b.onclick=()=>{state.view=b.dataset.view;render()});
}

render();
