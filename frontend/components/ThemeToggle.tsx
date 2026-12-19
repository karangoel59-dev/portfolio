import { useEffect, useRef } from "react";

type ColorScheme = "light" | "dark";
const STORAGE_KEY = "color-scheme";

function storedScheme(): ColorScheme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Follows the Modern Web Guidance dark-mode-toggle model:
 * the inline head script applies a stored override to <meta name="color-scheme">
 * before first paint, CSS maps that meta back to light-dark() tokens, and the
 * toggle writes an override only when it differs from the OS preference.
 */
export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]',
    );
    const button = buttonRef.current;
    if (!meta || !button) return;

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const systemScheme = (): ColorScheme => (darkQuery.matches ? "dark" : "light");
    const syncMeta = () => {
      meta.content = storedScheme() ?? "light dark";
    };

    const onClick = () => {
      const next: ColorScheme =
        (storedScheme() ?? systemScheme()) === "dark" ? "light" : "dark";
      try {
        if (next === systemScheme()) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable: the choice lasts for this page view */
      }
      syncMeta();
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) syncMeta();
    };

    syncMeta();
    button.addEventListener("click", onClick);
    darkQuery.addEventListener("change", syncMeta);
    window.addEventListener("storage", onStorage);
    return () => {
      button.removeEventListener("click", onClick);
      darkQuery.removeEventListener("change", syncMeta);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <button ref={buttonRef} className="theme-toggle" type="button">
      <svg
        className="theme-icon theme-icon-moon"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
      <svg
        className="theme-icon theme-icon-sun"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <span className="theme-label theme-label-dark">Switch to dark theme</span>
      <span className="theme-label theme-label-light">Switch to light theme</span>
    </button>
  );
}
