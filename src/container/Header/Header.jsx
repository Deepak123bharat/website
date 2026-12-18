import React, { useRef } from "react";
import { FiBookOpen, FiBriefcase, FiCode, FiFileText, FiMousePointer, FiPause, FiPlay } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { images, profile } from "../../constants";
import { Artwork, artUrl, usePlayback } from "../../components/Artwork";
import BookingLink from "../../components/BookingLink";
import { track } from "../../analytics";
import DeskMotion from "./DeskMotion";
import "./Header.scss";

const deskObjects = [
  { id: "work", label: "Projects", icon: FiCode },
  { id: "experience", label: "Experience", icon: FiBookOpen },
  { id: "documents", label: "Résumé", icon: FiFileText },
];

export default function Header({ openGuide }) {
  const { playing, reduced, toggle } = usePlayback();
  const deskImage = useRef(null);
  return (
    <section className="home-section" id="home" aria-labelledby="intro-name">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-role"><span aria-hidden="true" />Full-stack &amp; AI developer</p>
          <h1 id="intro-name">Deepak<br/><em>Rathore<span>.</span></em></h1>
          <p className="hero-intro">I build web apps and APIs, from a returns platform for retailers to AI-assisted feedback triage for Microsoft’s Roslyn team.</p>
          <div className="hero-actions">
            <BookingLink className="button primary" source="hero" />
            <a className="button" href={profile.resume} target="_blank" rel="noreferrer"><FiFileText />View résumé</a>
          </div>
          <div className="hero-byline">
            <Artwork gif={images.profile} poster={artUrl("profile-poster.png")} alt={profile.name} width="36" height="36" loading="eager" />
            <a href="#featured"><FiBriefcase aria-hidden="true" />My work</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" />GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" />LinkedIn</a>
          </div>
        </div>
        <figure className="studio-desk">
          <div className="desk-image">
            <Artwork scene="studio-desk" imageRef={deskImage} poster={artUrl("studio-desk.webp")} loading="eager"
              alt="Illustrated engineering desk with a code monitor, an open notebook, and a document folder" width="1080" height="720" />
            {playing && <DeskMotion imageRef={deskImage} />}
            <BookingLink className="desk-pin pin-booking" source="desk" />
            {deskObjects.map(({ id, label, icon: Icon }) => (
              <button type="button" key={id} className={"desk-pin pin-" + id}
                aria-label={"Explore " + label.toLowerCase()} aria-haspopup="dialog" onClick={() => openGuide(id)}>
                <Icon aria-hidden="true" />{label}
              </button>
            ))}
          </div>
          <figcaption><span><FiMousePointer aria-hidden="true" />Select an object to explore my work.</span>
            <button type="button" onClick={() => {
              track("animation_toggle", { playback: playing ? "paused" : "playing" });
              toggle();
            }} disabled={reduced}
              aria-label={reduced ? "Animations disabled by your reduced-motion setting" : playing ? "Pause all animations" : "Play all animations"}>
              {playing ? <FiPause /> : <FiPlay />}{reduced ? "Reduced motion" : playing ? "Pause animation" : "Play animation"}
            </button>
          </figcaption>
        </figure>
      </div>
      <ul className="proof-strip" aria-label="Career highlights">
        {profile.proof.map(item => <li key={item.label}>
          {item.href ? <a href={item.href}><strong>{item.value}</strong><span>{item.label}</span></a> :
            <div><strong>{item.value}</strong><span>{item.label}</span></div>}
        </li>)}
      </ul>
    </section>
  );
}
