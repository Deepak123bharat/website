import React, { useState } from "react";
import { HiCheck, HiOutlineClipboardCopy, HiOutlineMail } from "react-icons/hi";

import { FiLinkedin, FiPhone } from "react-icons/fi";
import { profile } from "../../constants";
import BookingLink from "../../components/BookingLink";
import AnalyticsSettings from "../../components/AnalyticsSettings";
import { track } from "../../analytics";
import { AppWrap, MotionWrap } from "../../wrapper";
import "./Footer.scss";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Hello Deepak"
)}`;

const contactCards = [
  { label: "Email", value: profile.email, href: mailto, icon: HiOutlineMail },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: FiPhone,
  },
  {
    label: "LinkedIn",
    value: profile.name,
    href: profile.linkedin,
    icon: FiLinkedin,
    external: true,
  },
];

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      track("email_copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; let the visitor copy it by hand.
      window.prompt("Copy my email address:", profile.email);
    }
  };

  return (
    <>
      <h2 className="head-text">
        Contact <span>Me</span>
      </h2>

      <p className="p-text app__footer-intro">
        Have a role or project in mind? Book a 15-minute call, send me an email,
        or connect on LinkedIn.
      </p>

      <div className="app__footer-actions">
        <BookingLink className="app__footer-btn" source="contact" />
        <a className="app__footer-btn app__footer-btn--ghost" href={mailto}>
          <HiOutlineMail aria-hidden="true" /> Email Me
        </a>
        <button
          type="button"
          className="app__footer-btn app__footer-btn--ghost"
          onClick={copyEmail}
        >
          {copied ? (
            <>
              <HiCheck aria-hidden="true" /> Copied!
            </>
          ) : (
            <>
              <HiOutlineClipboardCopy aria-hidden="true" /> Copy Email
            </>
          )}
        </button>
      </div>

      <div className="app__footer-cards">
        {contactCards.map((card) => (
          <a
            className="app__footer-card"
            href={card.href}
            key={card.label}
            {...(card.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <card.icon aria-hidden="true" />
            <div>
              <p className="p-text app__footer-card-label">{card.label}</p>
              <p className="p-text app__footer-card-value">{card.value}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="copyright">
        <AnalyticsSettings />
        <p className="p-text">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Footer, "app__footer"),
  "contact",
  "app__whitebg"
);
