// Üst menüdeki açık/koyu tema butonu. Temayı değiştirip seçimi localStorage'da sakladığı için tarayıcıda çalışır.
"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { MoonIcon, SunIcon } from "./icons";

// <html data-theme> değiştiğinde bileşeni yeniden çizer.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const isDarkTheme = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkTheme, () => false);

  function toggleTheme() {
    const root = document.documentElement;
    const next = isDark ? "light" : "dark";
    // Renklerin yumuşak geçişi için kısa süreliğine geçiş sınıfı eklenir.
    root.classList.add("theme-transition");
    root.dataset.theme = next;
    window.setTimeout(() => root.classList.remove("theme-transition"), 300);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // localStorage kullanılamıyorsa seçim yalnızca bu sayfada geçerli olur.
    }
  }

  return (
    <button
      type="button"
      className="button button-ghost button-icon theme-toggle"
      aria-label="Koyu tema"
      aria-pressed={isDark}
      title="Koyu tema"
      onClick={toggleTheme}
    >
      <MoonIcon className="theme-icon-moon" />
      <SunIcon className="theme-icon-sun" />
    </button>
  );
}
