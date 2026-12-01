import React, { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark");
  const toggle = () => {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* Storage is optional. */ }
    setDark(!dark);
  };
  return <button className="theme-toggle" type="button" role="switch" aria-checked={dark}
    aria-label="Dark theme" title={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={toggle}>
    {dark ? <FiSun /> : <FiMoon />}
  </button>;
}
