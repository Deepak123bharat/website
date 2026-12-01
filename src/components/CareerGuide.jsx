import React, { useEffect, useRef } from "react";
import { FiBookOpen, FiBriefcase, FiChevronDown, FiCode, FiExternalLink, FiFileText, FiX } from "react-icons/fi";
import { certificates, education, experiences, featuredWork, profile, recommendation } from "../constants";
import "./CareerGuide.scss";

const chapters = [
  { id: "work", title: "Projects", icon: FiCode },
  { id: "experience", title: "Experience", icon: FiBriefcase },
  { id: "documents", title: "Documents", icon: FiFileText },
];

function DocumentLink({ title, description, href }) {
  return (
    <a className="guide-document" href={href} target="_blank" rel="noreferrer">
      <FiFileText aria-hidden="true" />
      <span><strong>{title}</strong><small>{description}</small></span>
      <FiExternalLink aria-hidden="true" />
    </a>
  );
}

function Projects({ onJump }) {
  return <>
    {featuredWork.map(study => (
      <details key={study.id} className="guide-entry">
        <summary><span><small>{study.label}</small><strong>{study.title}</strong></span><FiChevronDown /></summary>
        <div className="guide-notes">
          <p>{study.tagline}</p>
          {study.shipped[0] && <p>{study.shipped[0]}</p>}
          <ul className="guide-tech" aria-label="Technologies">{study.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </details>
    ))}
    <a className="guide-jump" href="#featured" onClick={onJump}>Explore the full case studies</a>
  </>;
}

function Experience({ onJump }) {
  return <>
    {experiences.map(job => (
      <details key={job.company} className="guide-entry">
        <summary><span><small>{job.period}</small><strong>{job.company}</strong><span>{job.role}</span></span><FiChevronDown /></summary>
        <div className="guide-notes">
          <p>{typeof job.points[0] === "string" ? job.points[0] : job.points[0].text}</p>
          {job.points[0].result && <p><strong>{job.points[0].result}</strong></p>}
          <ul className="guide-tech" aria-label="Technologies">{job.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </details>
    ))}
    <a className="guide-jump" href="#experience" onClick={onJump}>Read the full work history</a>
  </>;
}

function Documents() {
  return <>
    <DocumentLink href={profile.resume} title="Résumé" description={profile.name + " · Full-stack and AI development"} />
    <DocumentLink href={recommendation.href} title="Reference letter" description={recommendation.author + " · " + recommendation.role} />
    {certificates.map(cert => <DocumentLink key={cert.title} href={cert.href} title={cert.title} description={cert.issuer + " · " + cert.detail} />)}
    {education.map(item => <div className="guide-degree" key={item.school}><strong>{item.degree}</strong><p>{item.school} · {item.period}</p></div>)}
  </>;
}

export default function CareerGuide({ section, onSelect, onClose }) {
  const dialog = useRef(null);
  const tabs = useRef([]);
  useEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    return () => { if (panel.open) panel.close(); };
  }, []);
  const close = () => dialog.current.close();
  const navigateTab = (event, index) => {
    const last = chapters.length - 1;
    const targets = { ArrowRight: (index + 1) % chapters.length, ArrowLeft: (index + last) % chapters.length, Home: 0, End: last };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = targets[event.key];
    onSelect(chapters[next].id);
    tabs.current[next].focus();
  };
  return (
    <dialog ref={dialog} className="career-guide" aria-labelledby="guide-title" onClose={onClose}
      onClick={event => { if (event.target === dialog.current) close(); }}>
      <div className="guide-shell">
        <header className="guide-header">
          <div><p><FiBookOpen aria-hidden="true" />{profile.name}</p><h2 id="guide-title">Career guide</h2></div>
          <button type="button" onClick={close} aria-label="Close career guide"><FiX /></button>
        </header>
        <div role="tablist" aria-label="Career guide chapters" className="guide-tabs">
          {chapters.map(({ id, title, icon: Icon }, index) => (
            <button key={id} role="tab" id={"tab-" + id} aria-selected={section === id}
              aria-controls={"guide-" + id} tabIndex={section === id ? 0 : -1}
              ref={node => { tabs.current[index] = node; }} onClick={() => onSelect(id)}
              onKeyDown={event => navigateTab(event, index)}><Icon aria-hidden="true" />{title}</button>
          ))}
        </div>
        {chapters.map(({ id }) => (
          <div key={id} id={"guide-" + id} role="tabpanel" aria-labelledby={"tab-" + id} hidden={section !== id}
            className="guide-content" tabIndex={0}>
            {id === "work" && <Projects onJump={close} />}
            {id === "experience" && <Experience onJump={close} />}
            {id === "documents" && <Documents />}
          </div>
        ))}
      </div>
    </dialog>
  );
}
