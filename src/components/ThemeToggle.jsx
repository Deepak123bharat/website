import React, { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { MdOutlineBrightness6 } from "react-icons/md";
import { track } from "../analytics";

const options = {
  system: { label: "System default", icon: FiMonitor },
  light: { label: "Light", icon: FiSun },
  dark: { label: "Dark", icon: FiMoon },
};

export default function ThemeToggle({ onOpen }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);
  const menu = useRef(null);
  const [preference, setPreference] = useState(() =>
    typeof document !== "undefined" ? document.documentElement.dataset.themePreference || "system" : "system"
  );

  useEffect(() => {
    const scheme = window.matchMedia?.("(prefers-color-scheme: dark)");
    const apply = () => {
      const theme = preference === "system" ? (scheme?.matches ? "dark" : "light") : preference;
      document.documentElement.dataset.themePreference = preference;
      document.documentElement.dataset.theme = theme;
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.content = theme === "dark" ? "#211c19" : "#ffffff";
    };
    apply();
    if (preference === "system") {
      scheme?.addEventListener("change", apply);
      return () => scheme?.removeEventListener("change", apply);
    }
  }, [preference]);

  useEffect(() => {
    const sync = event => {
      if (event.storageArea !== window.localStorage || (event.key !== "theme" && event.key !== null)) return;
      const value = event.newValue;
      setPreference(value === "light" || value === "dark" ? value : "system");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    menu.current.querySelector('[aria-checked="true"]').focus({ preventScroll: true });
    const dismiss = event => {
      if (!picker.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  const show = () => {
    onOpen?.();
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  };
  const choose = value => {
    if (value !== preference) track("theme_change", { theme_preference: value });
    setPreference(value);
    try {
      if (value === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", value);
    } catch { /* The selection still applies when storage is unavailable. */ }
    close();
  };
  const navigate = event => {
    if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") event.preventDefault();
      close();
      return;
    }
    const items = Array.from(menu.current.children);
    const index = items.indexOf(document.activeElement);
    const destinations = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      items[destinations[event.key]].focus();
    }
  };
  return (
    <div className="theme-picker" ref={picker} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button className="theme-toggle" type="button" ref={trigger} aria-haspopup="menu"
        aria-expanded={open} aria-controls={open ? "theme-menu" : undefined}
        title={`Change theme (current: ${options[preference].label})`}
        onClick={() => open ? setOpen(false) : show()}
        onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show();
          }
        }}>
        <MdOutlineBrightness6 aria-hidden="true" />Theme<FiChevronDown className="theme-chevron" aria-hidden="true" />
      </button>
      {open && <div className="theme-menu" id="theme-menu" role="menu" aria-label="Color theme" ref={menu} onKeyDown={navigate}>
        {Object.entries(options).map(([value, { label, icon: Icon }]) => (
          <button type="button" role="menuitemradio" aria-checked={preference === value}
            tabIndex={-1} key={value} onClick={() => choose(value)}>
            <Icon aria-hidden="true" /><span>{label}</span>
            {preference === value && <FiCheck className="theme-check" aria-hidden="true" />}
          </button>
        ))}
      </div>}
    </div>
  );
}
