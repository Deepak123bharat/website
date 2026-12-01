import React from "react";
import { AiFillEye, AiFillGithub } from "react-icons/ai";
import { Artwork } from "../../components/Artwork";

import { AppWrap, MotionWrap } from "../../wrapper";
import { projects } from "../../constants";
import "./Work.scss";

const Work = () => {
  return (
    <>
      <h2 className="head-text">
        Open Source <span>Projects</span>
      </h2>

      <div className="app__work-portfolio">
        {projects.map((work) => {
          const TileIcon = work.icon;
          const codeHref = work.contributionLink || work.codeLink;
          const codeLabel = work.contributionLink ? "Merged PRs" : "Code";
          const codeAriaLabel = work.contributionLink
            ? `Merged pull requests for ${work.title}`
            : `Source code for ${work.title}`;

          return (
            <article className="app__work-item app__flex" key={work.title}>
              <div className="app__work-img app__flex">
                {work.scene ? (
                  <Artwork scene={work.scene} alt={work.title} />
                ) : work.image ? (
                  <img src={work.image} alt={work.title} />
                ) : (
                  <div className="app__work-tile app__flex">
                    <TileIcon aria-hidden="true" />
                  </div>
                )}

                <div className="app__work-hover app__flex">
                  {work.projectLink && (
                    <a
                      href={work.projectLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${work.title}`}
                    >
                      <div className="app__flex">
                        <AiFillEye />
                      </div>
                    </a>
                  )}
                  {codeHref && (
                    <a
                      href={codeHref}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={codeAriaLabel}
                    >
                      <div className="app__flex">
                        <AiFillGithub />
                      </div>
                    </a>
                  )}
                </div>
              </div>

              <div className="app__work-content app__flex">
                <h3 className="bold-text">{work.title}</h3>
                <p className="p-text" style={{ marginTop: 10 }}>
                  {work.description}
                </p>

                <div className="app__work-links">
                  {work.projectLink && (
                    <a href={work.projectLink} target="_blank" rel="noreferrer">
                      <AiFillEye /> Visit
                    </a>
                  )}
                  {codeHref && (
                    <a
                      href={codeHref}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={codeAriaLabel}
                    >
                      <AiFillGithub aria-hidden="true" /> {codeLabel}
                    </a>
                  )}
                </div>

                <div className="app__work-tag app__flex">
                  <p className="p-text">{work.tags[0]}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Work, "app__works"),
  "work",
  "app__primarybg"
);
