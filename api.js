:root{
  --bg:#f6f7f9; --surface:#ffffff; --surface-2:#f0f2f5;
  --border:#e3e6ea; --text:#0f172a; --muted:#5b6472;
  --accent:#0b5fff; --accent-2:#1e88ff; --accent-soft:#e8f0ff;
  --success:#0f9d58; --warn:#c47a00; --danger:#c62828;
  --shadow:0 1px 2px rgba(15,23,42,.06), 0 8px 24px rgba(15,23,42,.06);
  --radius:12px; --radius-sm:8px;
  --font:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
}
[data-theme="dark"]{
  --bg:#0b0f17; --surface:#121826; --surface-2:#182033;
  --border:#243049; --text:#e6ecf5; --muted:#93a0b8;
  --accent:#4c9aff; --accent-2:#7fb8ff; --accent-soft:#132447;
  --shadow:0 1px 2px rgba(0,0,0,.4), 0 12px 32px rgba(0,0,0,.35);
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:var(--font);font-size:14px;line-height:1.45}
a{color:var(--accent);text-decoration:none}
h1,h2,h3{margin:0 0 8px;font-weight:600;letter-spacing:-.01em}
h1{font-size:22px} h2{font-size:18px} h3{font-size:15px}
small{color:var(--muted)}
.container{max-width:1400px;margin:0 auto;padding:16px 24px}
.grid{display:grid;gap:16px}
.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.spacer{flex:1}
.hidden{display:none!important}
::selection{background:var(--accent-soft);color:var(--text)}
