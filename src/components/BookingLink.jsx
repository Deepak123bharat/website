import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiCalendar, FiExternalLink, FiX } from "react-icons/fi";
import { profile } from "../constants";
import "./BookingLink.scss";

function BookingDialog({ onClose }) {
  const dialog = useRef(null);
  const [loading, setLoading] = useState(true);
  const embed = new URL(profile.calendly);
  embed.searchParams.set("embed_domain", window.location.host);
  embed.searchParams.set("embed_type", "Inline");

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return createPortal(
    <dialog className="booking" ref={dialog} aria-labelledby="booking-title" onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
      <header>
        <h2 id="booking-title">Book a call</h2>
        <a href={profile.calendly} target="_blank" rel="noreferrer">
          Open in Calendly <FiExternalLink aria-hidden="true" />
        </a>
        <button type="button" aria-label="Close booking" onClick={() => dialog.current.close()}>
          <FiX aria-hidden="true" />
        </button>
      </header>
      <div className="booking-calendar">
        {loading && <p role="status">Loading available times…</p>}
        <iframe src={embed.href} title={`Schedule a call with ${profile.name}`} onLoad={() => setLoading(false)} />
      </div>
    </dialog>,
    document.body
  );
}

export default function BookingLink({ className }) {
  const [open, setOpen] = useState(false);

  function showCalendar(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !window.HTMLDialogElement?.prototype.showModal) return;
    event.preventDefault();
    setOpen(true);
  }

  return <>
    <a className={className} href={profile.calendly} target="_blank" rel="noreferrer"
      aria-label="Book a call on Calendly" onClick={showCalendar}>
      <FiCalendar aria-hidden="true" />Book a call
    </a>
    {open && <BookingDialog onClose={() => setOpen(false)} />}
  </>;
}
