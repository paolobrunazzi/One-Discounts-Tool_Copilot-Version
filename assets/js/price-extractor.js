import { mountTopBar } from "./nav.js";
import { applyI18n, t } from "./i18n.js";
import { apiFetch } from "./api.js";
import { fmt, money, pct } from "./utils.js";

await mountTopBar("priceExtractor");
const app = document.getElementById("app");

const state = { urls:"", mode:"auto", maxOut:50, maxPages:3, loading:false, rows:[], warnings:[], selected:null };

function render(){
  app.innerHTML = `
    <div class="card"><h1 data-i18n="priceExtractor"></h1></div>
    <div class="card">
      <div class="field"><label data-i18n="links"></label>
        <textarea id="urls" rows="4" placeholder="https://...">${state.urls}</textarea>
      </div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);margin-top:10px">
        <div class="field"><label data-i18n="mode"></label>
          <select id="mode">
            <option value="auto" ${state.mode==='auto'?'selected':''}>Auto</option>
            <option value="product" ${state.mode==='product'?'selected':''}>Product page</option>
            <option value="listing" ${state.mode==='listing'?'selected':''}>Listing</option>
          </select></div>
        <div class="field"><label data-i18n="maxOut"></label><input type="number" id="mx" value="${state.maxOut}"></div>
        <div class="field"><label data-i18n="maxPages"></label><input type="number" id="mp" value="${state.maxPages}"></div>
        <div class="field" style="justify-content:flex-end"><button class="btn" id="go" ${state.loading?'disabled':''}>${state.loading?t('loading'):t('extract')}</button></div>
      </div>
      ${state.warnings.map(w=>`<div class="warning">${w}</div>`).join("")}
    </div>

    <div class="card">
      <div class="row"><h2>Results (${state.rows.length})</h2><div class="spacer"></div>
        <button class="btn subtle" id="xlsx" ${!state.rows.length?'disabled':''} data-i18n="export"></button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th data-i18n="site"></th><th data-i18n="brand"></th><th data-i18n="model"></th>
          <th data-i18n="sku"></th><th data-i18n="price"></th><th data-i18n="startPrice"></th>
          <th data-i18n="discount"></th><th data-i18n="link"></th>
        </tr></thead>
        <tbody>${state.rows.length ? state.rows.map((r,i)=>`
          <tr data-i="${i}" class="${state.selected===i?'selected':''}">
            <td>${r.site||"-"}</td><td>${r.brand||"-"}</td><td>${r.model||"-"}</td>
            <td>${r.sku||"-"}</td>
            <td>${r.price!=null?money(r.price):"-"}</td>
            <td>${r.startPrice!=null?money(r.startPrice):"-"}</td>
            <td>${r.discount!=null?pct(r.discount):"-"}</td>
            <td><a href="${r.url}" target="_blank" rel="noopener">open</a></td>
          </tr>`).join("") : `<tr><td colspan="8" style="text-align:center;color:var(--muted)" data-i18n="noData"></td></tr>`}
        </tbody>
      </table></div>
    </div>
  `;
  attach();
  applyI18n();
}

function attach(){
  document.getElementById("urls").oninput = e => state.urls = e.target.value;
  document.getElementById("mode").onchange = e => state.mode = e.target.value;
  document.getElementById("mx").oninput = e => state.maxOut = +e.target.value||50;
  document.getElementById("mp").oninput = e => state.maxPages = +e.target.value||3;
  document.getElementById("go").onclick = runExtract;
  const xl = document.getElementById("xlsx"); if(xl) xl.onclick = exportXlsx;
  document.querySelectorAll("tbody tr[data-i]").forEach(tr=>{
    tr.onclick = ()=>{ state.selected=+tr.dataset.i; openDrawer(state.rows[state.selected]); render(); };
  });
}

async function runExtract(){
  const urls = state.urls.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if (!urls.length) return;
  state.loading = true; state.warnings = []; render();
  try {
    const res = await apiFetch("/api/scrape", {
      method:"POST",
      body: JSON.stringify({ urls, mode:state.mode, maxOutput:state.maxOut, maxPages:state.maxPages })
    });
    const data = await res.json();
    state.rows = data.rows || [];
    state.warnings = data.warnings || [];
  } catch(e){
    state.warnings.push("Request failed: " + e.message);
  }
  state.loading = false; render();
}

function openDrawer(r){
  document.getElementById("drawerBody").innerHTML = `
    <h2>${r.brand||""} ${r.model||""}</h2>
    ${r.image ? `<img src="${r.image}" style="width:100%;border-radius:8px;margin:8px 0">` : ""}
    <table><tbody>
      <tr><td>Site</td><td>${r.site||"-"}</td></tr>
      <tr><td>SKU</td><td>${r.sku||"-"}</td></tr>
      <tr><td>Price</td><td>${r.price!=null?money(r.price):"-"}</td></tr>
      <tr><td>Start price</td><td>${r.startPrice!=null?money(r.startPrice):"-"}</td></tr>
      <tr><td>Discount</td><td>${r.discount!=null?pct(r.discount):"-"}</td></tr>
      <tr><td>URL</td><td><a href="${r.url}" target="_blank">open</a></td></tr>
    </tbody></table>
    ${r.description?`<p style="margin-top:12px">${r.description}</p>`:""}
  `;
  document.getElementById("drawer").classList.add("open");
}
document.getElementById("closeDrawer").onclick = ()=> document.getElementById("drawer").classList.remove("open");

async function exportXlsx(){
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Prices");
  ws.columns = [
    {header:"Site",key:"site",width:22},{header:"Brand",key:"brand",width:16},
    {header:"Model",key:"model",width:26},{header:"SKU",key:"sku",width:18},
    {header:"Price",key:"price",width:12},{header:"Start price",key:"startPrice",width:12},
    {header:"Discount %",key:"discount",width:12},{header:"URL",key:"url",width:60},
  ];
  state.rows.forEach(r=>ws.addRow(r));
  ws.getRow(1).font = {bold:true};
  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = `prices_${new Date().toISOString().slice(0,10)}.xlsx`; a.click();
}
render();
