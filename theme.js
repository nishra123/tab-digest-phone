// Light or dark look. Runs before the page draws so it never flashes the wrong colours.
// No choice saved = follow the phone or computer's own setting.
(() => {
  const KEY = "td-theme";
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: dark)");
  const BG = { light: "#FFF7EC", dark: "#17120E" };
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const current = () => saved() || (media.matches ? "dark" : "light");
  function apply() {
    const t = saved();
    if (t) root.dataset.theme = t; else delete root.dataset.theme;
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = BG[current()];
  }
  window.tdTheme = {
    current,
    toggle() {
      const next = current() === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
      apply();
      return next;
    },
  };
  apply();
  media.addEventListener?.("change", apply);
  document.addEventListener("DOMContentLoaded", apply);
})();
