import { mountTopBar } from "./nav.js";
import { t, applyI18n } from "./i18n.js";
import { fmt, money, pct } from "./utils.js";

await mountTopBar("targetBonus");
const app = document.getElementById("app");

const state = {
  prev: 1_000_000, expected: 1_050_000, basePayout: 100,
  rows: [
    { target:1_020_000, disc:1.0 },
    { target:1_050_000, disc:2.0 },
    { target:1_080_000, disc:3.0 },
    { target:1_120_000, disc:4.0 },
    { target:1_150_000, disc:5.0 },
  ]
};

function computeRows(){
  return state.rows.map((r,i)=>{
    const growth = state.prev ? (r.target/state.prev-1)*100 : 0;
    const payoutBase = r.target * state.basePayout/100;
    const nns = payoutBase * r.disc/100;
    const prev = i>0 ? state.rows[i-1] : null;
    const deltaLY = r.target - state.prev;
    const deltaPrev = prev ? r.target - prev.target : 0;
    const growthPrev = prev && prev.target ? (r.target/prev.target-1)*100 : 0;
    return { ...r, growth, nns, deltaLY, deltaPrev, growthPrev };
  });
}
function landingIndex(rows){
  let idx=-1;
  rows.forEach((r,i)=>{ if (state.expected >= r.target) idx=i; });
  return idx;
}
function sanitizeSuggestion(rows){
  const warns = [];
  rows.forEach((r,i)=>{
    if (r.disc <= 0) warns.push({i, msg:`Row ${i+1}: discount too low.`});
    if (i>0 && r.disc <= rows[i-1].disc) warns.push({i, msg:`Row ${i+1}: discount must be > previous (${pct(rows[i-1].disc)}).`, suggest: (rows[i-1].disc+0.5).toFixed(2)});
    if (r.disc > 15) warns.push({i, msg:`Row ${i+1}: discount unusually high (${pct(r.disc)}).`});
  });
  return warns;
}

function render(){
  const rows = computeRows();
  const li = landingIndex(rows);
  const warns = sanitizeSuggestion(rows);

  app.innerHTML = `
    <div class="card"><h1 data-i18n="targetBonus"></h1></div>

    <div class="card">
      <div class="grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="field"><label data-i18n="prevNS"></label><input type="number" id="prev" value="${state.prev}"></div>
        <div class="field"><label data-i18n="expected"></label><input type="number" id="exp" value="${state.expected}"></div>
        <div class="field"><label data-i18n="basePayout"></label><input type="number" id="bp" value="${state.basePayout}" step="1"></div>
      </div>
    </div>

    <div class="card">
      <div class="row">
        <h2 data-i18n="target"></h2><div class="spacer"></div>
        <button class="btn subtle" id="add">+</button>
        <button class="btn subtle" id="rem">-</button>
      </div>
      ${warns.map(w=>`<div class="warning">${w.msg}${w.suggest?` Suggested: <b>${w.suggest}%</b>.`:""}</div>`).join("")}
      <div class="table-wrap"><table>
        <thead><tr>
          <th data-i18n="target"></th>
          <th data-i18n="nsGrowth"></th>
          <th data-i18n="disc"></th>
          <th data-i18n="nnsImpact"></th>
          <th data-i18n="deltaLY"></th>
          <th data-i18n="deltaPrev"></th>
          <th data-i18n="growthPrev"></th>
        </tr></thead>
        <tbody>${rows.map((r,i)=>`
          <tr class="${i===li?'highlight':''}">
            <td><input type="number" data-i="${i}" data-k="target" value="${r.target}"></td>
            <td>${pct(r.growth)}</td>
            <td><input type="number" step="0.1" data-i="${i}" data-k="disc" value="${r.disc}" style="width:80px"></td>
            <td>${money(r.nns)}</td>
            <td>${money(r.deltaLY)}</td>
            <td>${money(r.deltaPrev)}</td>
            <td>${pct(r.growthPrev)}</td>
          </tr>`).join("")}</tbody>
      </table></div>
      ${li>=0?`<div class="info" data-i18n="landing"></div>`:""}
    </div>

    <div class="card">
      <h2>Chart</h2>
      <div class="wf-chart" style="align-items:flex-end">
        ${rows.map((r,i)=>{
          const max = Math.max(...rows.map(x=>x.target));
          const hNS = r.target/max*220;
          const hNNS = r.target?((r.nns/r.target)*220*3):0;
          return `<div class="wf-bar ${i===li?'total':''}">
            <span class="val">NS ${money(r.target)}<br>NNS ${money(r.nns)}</span>
            <div class="bar" style="height:${hNS}px"></div>
            <div class="bar" style="height:${hNNS}px;background:var(--danger);width:60%"></div>
            <span class="lbl">T${i+1}</span></div>`;
        }).join("")}
      </div>
      <small>Legenda: barra blu = NS, barra rossa = NNS impact.</small>
    </div>
  `;
  attach();
  applyI18n();
}
function attach(){
  document.getElementById("prev").oninput = e => { state.prev=+e.target.value||0; render(); };
  document.getElementById("exp").oninput  = e => { state.expected=+e.target.value||0; render(); };
  document.getElementById("bp").oninput   = e => { state.basePayout=+e.target.value||0; render(); };
  document.getElementById("add").onclick = ()=>{
    const last = state.rows.at(-1);
    state.rows.push({ target: (last?.target||0)+30_000, disc:(last?.disc||1)+0.5 }); render();
  };
  document.getElementById("rem").onclick = ()=>{ if(state.rows.length>1){state.rows.pop(); render();} };
  document.querySelectorAll("input[data-i]").forEach(inp=>{
    inp.oninput = e => {
      state.rows[+inp.dataset.i][inp.dataset.k] = +e.target.value || 0;
      render();
    };
  });
}
render();
