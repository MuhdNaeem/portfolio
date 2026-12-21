const THEME_INIT_SCRIPT = `
(function () {
  try {
    var storageKey = "portfolio-theme";
    var stored = window.localStorage.getItem(storageKey);
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

/**
 * Inline head script that resolves the initial theme before first paint,
 * respecting localStorage first and falling back to OS prefers-color-scheme.
 */
export function ThemeScript() {
  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
    />
  );
}
