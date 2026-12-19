// Açık/koyu tema ayarları: saklama anahtarı ve sayfa boyanmadan önce temayı atayan script.

export const THEME_STORAGE_KEY = "theme";

// <head> içinde satır içi çalışır; temayı ilk boyamadan önce <html data-theme> olarak atar.
// Kayıtlı bir seçim yoksa sistem tercihi (prefers-color-scheme) uygulanır ve izlenir.
export const themeInitScript = `(function () {
  try {
    var root = document.documentElement;
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var stored = localStorage.getItem("${THEME_STORAGE_KEY}");
    var valid = stored === "light" || stored === "dark";
    root.dataset.theme = valid ? stored : media.matches ? "dark" : "light";
    media.addEventListener("change", function (event) {
      var current = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (current !== "light" && current !== "dark") {
        root.dataset.theme = event.matches ? "dark" : "light";
      }
    });
  } catch (error) {}
})();`;
