export function initTheme(){
  const saved = localStorage.getItem("odt_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
}
export function toggleTheme(){
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("odt_theme", next);
}
