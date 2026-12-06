// Light or dark look. Runs before the page draws so it never flashes the wrong colours.
// Light unless the user has picked dark with the moon button.
(() => {
  const KEY = "td-theme";
  const root = document.documentElement;
  const BG = { light: "#FFF7EC", dark: "#17120E" };
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const current = () => (saved() === "dark" ? "dark" : "light");
  function apply() {
    root.dataset.theme = current();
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
  document.addEventListener("DOMContentLoaded", apply);
})();
