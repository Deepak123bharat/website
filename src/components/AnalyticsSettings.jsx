import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiBarChart2 } from "react-icons/fi";
import { observePortfolio, setAnalyticsConsent, siteMeasurementId } from "../analytics";
import "./AnalyticsSettings.scss";

const storageKey = "portfolio-ga4-consent";

function savedChoice() {
  try {
    const choice = localStorage.getItem(storageKey);
    if (choice === "yes" || choice === "no") return choice;
  } catch { /* Keep the choice in memory when storage is blocked. */ }
  return null;
}

export default function AnalyticsSettings({ id = siteMeasurementId() }) {
  const [choice, setChoice] = useState(() => id ? savedChoice() : null);
  const [editing, setEditing] = useState(false);
  const settings = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!id) return;
    const sync = event => {
      if (event.key === storageKey || event.key === null) setChoice(savedChoice());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setAnalyticsConsent(id, choice === "yes");
    if (choice === "yes") return observePortfolio();
  }, [id, choice]);

  useEffect(() => {
    if (editing) panel.current.focus({ preventScroll: true });
  }, [editing]);

  if (!id) return null;
  function choose(value) {
    try { localStorage.setItem(storageKey, value); } catch { /* This visit only. */ }
    setChoice(value);
    if (editing) settings.current.focus({ preventScroll: true });
    setEditing(false);
  }

  return <>
    <button type="button" className="analytics-settings" ref={settings} onClick={() => setEditing(true)}>
      Analytics settings
    </button>
    {(!choice || editing) && createPortal(
      <aside className="analytics-panel" ref={panel} tabIndex={-1} aria-labelledby="analytics-title">
        <h2 id="analytics-title"><FiBarChart2 aria-hidden="true" /> Analytics cookies</h2>
        <p>I use Google Analytics to see which projects visitors explore and how often they book calls.
          You can change your choice in the footer.{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses data</a>
        </p>
        <div>
          <button type="button" className="button" onClick={() => choose("no")}>Decline</button>
          <button type="button" className="button primary" onClick={() => choose("yes")}>Allow analytics</button>
        </div>
      </aside>, document.body
    )}
  </>;
}
