"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./ui/icons";

type Theme = "light" | "dark";

/* The theme lives on <html data-theme>, set pre-paint by the inline script in
   layout.tsx. Subscribing to that attribute keeps every toggle instance in
   sync without setState-in-effect. */
function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => obs.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerTheme = (): Theme => "light";

export default function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "light" ? "dark" : "light";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  if (withLabel) {
    return (
      <button type="button" onClick={toggle} className="btn btn-secondary w-full justify-start">
        {theme === "light" ? <MoonIcon /> : <SunIcon />}
        {theme === "light" ? "Dark theme" : "Light theme"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="icon-btn"
    >
      {theme === "light" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
