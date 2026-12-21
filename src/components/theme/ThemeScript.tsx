const THEME_INIT_SCRIPT = `
(function () {
  try {
    var storageKey = "portfolio-theme";
    var stored = window.localStorage.getItem(storageKey);
    var isDark = stored === "light" ? false : true;
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

/**
 * Inline head script that defaults to the high-contrast AI dark theme on first
 * visit while respecting any explicit light/dark preference saved by the visitor.
 */
export function ThemeScript() {
  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
    />
  );
}
