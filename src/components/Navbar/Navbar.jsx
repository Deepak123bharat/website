import React, { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiCode, FiMenu, FiX } from "react-icons/fi";
import { navItems } from "../../constants";
import ThemeToggle from "../ThemeToggle";
import "./Navbar.scss";

export default function Navbar({ openGuide }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menu = useRef(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -65%" });
    document.querySelectorAll("main > section[id]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <header className="masthead"><div className="nav-inner">
    <a className="wordmark" href="#home" aria-label="Deepak Rathore, home">
      <i className="studio-mark" aria-hidden="true"><FiCode /></i>Deepak<span>.dev</span>
    </a>
    <nav id="main-nav" aria-label="Portfolio" className={open ? "nav-links open" : "nav-links"} onKeyDown={e => {
      if (e.key === "Escape") { setOpen(false); menu.current.focus(); }
    }}>
      {navItems.map(item => <a href={"#" + item.id} key={item.id} aria-current={active === item.id ? "location" : undefined}
        onClick={() => setOpen(false)}>{item.label}</a>)}
    </nav>
    <div className="nav-actions"><button className="guide-link" aria-haspopup="dialog" aria-label="Open career guide" onClick={() => {setOpen(false); openGuide();}}>
      <FiBookOpen /><span className="guide-label">Career guide</span><span className="guide-label-short">Guide</span></button>
      <ThemeToggle onOpen={() => setOpen(false)} />
      <button ref={menu} className="nav-menu" aria-expanded={open} aria-controls="main-nav"
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(value => !value)}>{open ? <FiX /> : <FiMenu />}</button>
    </div>
  </div></header>;
}
