import React from "react";

const AppWrap = (Component, id, className = "") => function PortfolioSection() {
  return <section id={id} className={`app__container ${className}`}>
    <div className="app__wrapper"><Component /></div>
  </section>;
};

export default AppWrap;
