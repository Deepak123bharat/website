import React from "react";
import { FiCode, FiCpu, FiGitBranch, FiLayers } from "react-icons/fi";
import { AppWrap, MotionWrap } from "../../wrapper";
import { Artwork, artUrl } from "../../components/Artwork";
import { abouts, images, profile } from "../../constants";
import "./About.scss";

const icons = [FiCode, FiCpu, FiLayers, FiGitBranch];
const About = () => <>
  <h2 className="head-text">About me<span>.</span></h2>
  <div className="about-bio"><Artwork gif={images.profile} poster={artUrl("profile-poster.png")} alt={profile.name} /><p className="about-summary">{profile.summary}</p></div>
  <div className="about-grid">{abouts.map(({ title, description }, index) => {
    const Icon = icons[index];
    return <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>;
  })}</div>
</>;
export default AppWrap(MotionWrap(About, "app__about"), "about");
