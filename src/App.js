import React, { useState } from "react";
import { About, Experience, Featured, Footer, Header, Skills, Work } from "./container";
import { Navbar } from "./components";
import { PlaybackProvider } from "./components/Artwork";
import CareerGuide from "./components/CareerGuide";
import WaterRipples from "./components/WaterRipples";
import { track } from "./analytics";
import "./App.scss";

export default function App() {
  const [guideSection, setGuideSection] = useState(null);
  function openGuide(section) {
    track("career_guide_open", { section_name: section });
    setGuideSection(section);
  }
  return (
    <PlaybackProvider>
      <div className="app">
        <a href="#main" className="skip">Skip to content</a>
        <Navbar openGuide={() => openGuide("experience")} />
        <main id="main">
          <Header openGuide={openGuide} />
          <Featured /><About /><Experience /><Skills /><Work /><Footer />
        </main>
        {guideSection && (
          <CareerGuide section={guideSection} onSelect={setGuideSection} onClose={() => setGuideSection(null)} />
        )}
        <WaterRipples />
      </div>
    </PlaybackProvider>
  );
}
