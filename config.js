/* Top bar */
.topbar{position:sticky;top:0;z-index:50;background:var(--surface);border-bottom:1px solid var(--border);
  display:flex;align-items:center;gap:12px;padding:10px 20px}
.topbar .brand{font-weight:700;letter-spacing:-.02em;font-size:15px;display:flex;align-items:center;gap:8px}
.topbar .brand .dot{width:8px;height:8px;background:var(--accent);border-radius:50%}
.nav-center{margin:0 auto;display:flex;align-items:center;gap:8px}
.section-select{background:var(--surface-2);border:1px solid var(--border);color:var(--text);
  padding:8px 12px;border-radius:10px;min-width:230px;font-size:13px}
.icon-btn{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);background:var(--surface-2);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:.15s;color:var(--text)}
.icon-btn:hover{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}
.lang-select,.theme-btn{background:var(--surface-2);border:1px solid var(--border);color:var(--text);
  padding:6px 10px;border-radius:8px;font-size:12px;cursor:pointer}

.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
  padding:18px;box-shadow:var(--shadow)}
.card + .card{margin-top:16px}
.card h2{display:flex;align-items:center;gap:8px}

.btn{background:var(--accent);color:#fff;border:0;padding:9px 14px;border-radius:8px;font-weight:600;
  cursor:pointer;transition:.15s;font-size:13px}
.btn:hover{background:var(--accent-2)}
.btn.ghost{background:transparent;color:var(--accent);border:1px solid var(--accent)}
.btn.subtle{background:var(--surface-2);color:var(--text);border:1px solid var(--border)}
.btn.subtle:hover{border-color:var(--accent);color:var(--accent)}
.btn.danger{background:var(--danger)}
[data-theme="dark"] .btn{color:#031024}
.btn:disabled{opacity:.5;cursor:not-allowed}

.field{display:flex;flex-direction:column;gap:4px;min-width:0}
.field label{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
input[type=text],input[type=number],input[type=email],input[type=password],select,textarea{
  background:var(--surface-2);border:1px solid var(--border);border-radius:8px;
  padding:9px 10px;color:var(--text);font-size:13px;width:100%;transition:.15s;font-family:var(--font)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--accent);
  box-shadow:0 0 0 3px var(--accent-soft)}
input[type=range]{accent-color:var(--accent);width:100%}
.hint{font-size:11px;color:var(--muted);margin-top:2px}

table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
th,td{padding:8px 10px;border-bottom:1px solid var(--border);text-align:right;white-space:nowrap}
th:first-child,td:first-child{text-align:left}
thead th{background:var(--surface-2);position:sticky;top:0;font-weight:600;font-size:11px;
  text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
tbody tr:hover{background:var(--surface-2)}
tbody tr.selected{background:var(--accent-soft)}
tbody tr.highlight{background:var(--accent-soft);font-weight:600}
.table-wrap{overflow:auto;max-height:600px;border:1px solid var(--border);border-radius:var(--radius-sm)}

.recap{display:flex;gap:24px;padding:14px 18px;background:linear-gradient(180deg,var(--accent-soft),transparent);
  border:1px solid var(--border);border-radius:var(--radius);margin-bottom:14px;flex-wrap:wrap}
.recap .kpi{display:flex;flex-direction:column}
.recap .kpi .lbl{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
.recap .kpi .val{font-size:18px;font-weight:700}

.step{display:grid;grid-template-columns:180px 1fr 100px 130px 130px 40px;gap:8px;
  align-items:end;padding:8px 0;border-bottom:1px dashed var(--border)}
.step .name{font-weight:500}
.step select,.step input{padding:6px 8px;font-size:12px}
.remove-btn{background:transparent;border:1px solid var(--border);border-radius:6px;color:var(--muted);
  width:32px;height:32px;cursor:pointer}
.remove-btn:hover{color:var(--danger);border-color:var(--danger)}

.toggle{display:inline-flex;background:var(--surface-2);border:1px solid var(--border);border-radius:8px;padding:2px}
.toggle button{background:transparent;border:0;padding:6px 14px;border-radius:6px;color:var(--muted);cursor:pointer;font-size:12px}
.toggle button.active{background:var(--accent);color:#fff}
[data-theme="dark"] .toggle button.active{color:#031024}

.drawer{position:fixed;top:0;right:0;width:420px;max-width:100vw;height:100vh;
  background:var(--surface);border-left:1px solid var(--border);padding:20px;overflow:auto;
  transform:translateX(100%);transition:transform .25s ease;z-index:60;box-shadow:var(--shadow)}
.drawer.open{transform:translateX(0)}
.drawer .close{position:absolute;top:12px;right:12px}

.warning{background:rgba(196,122,0,.1);border:1px solid var(--warn);color:var(--warn);
  padding:10px 12px;border-radius:8px;font-size:12px;margin:8px 0}
.info{background:var(--accent-soft);border:1px solid var(--accent);color:var(--accent);
  padding:10px 12px;border-radius:8px;font-size:12px;margin:8px 0}

.wf-chart{display:flex;align-items:flex-end;gap:6px;height:260px;padding:16px;
  background:var(--surface-2);border-radius:var(--radius-sm);overflow-x:auto}
.wf-bar{min-width:60px;display:flex;flex-direction:column;align-items:center;gap:4px}
.wf-bar .bar{width:100%;background:var(--accent);border-radius:6px 6px 0 0;position:relative;transition:.3s}
.wf-bar.neg .bar{background:var(--danger)}
.wf-bar.total .bar{background:var(--success)}
.wf-bar .lbl{font-size:10px;color:var(--muted);text-align:center;max-width:80px}
.wf-bar .val{font-size:11px;font-weight:600}

button,select,input{transition:all .15s ease}
.fade-in{animation:fade .25s ease}
@keyframes fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}

@media (max-width:900px){
  .step{grid-template-columns:1fr 1fr;gap:6px}
  .drawer{width:100%}
  .nav-center{order:3;width:100%;justify-content:center;margin-top:8px}
  .topbar{flex-wrap:wrap}
}
