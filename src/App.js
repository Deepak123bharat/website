import React, { useState } from "react";
import { About, Experience, Featured, Footer, Header, Skills, Work } from "./container";
import { Navbar } from "./components";
import { PlaybackProvider } from "./components/Artwork";
import CareerGuide from "./components/CareerGuide";
import WaterRipples from "./components/WaterRipples";
import "./App.scss";

export default function App() {
  const [guideSection, setGuideSection] = useState(null);
  return (
    <PlaybackProvider>
      <div className="app">
        <a href="#main" className="skip">Skip to content</a>
        <Navbar openGuide={() => setGuideSection("experience")} />
        <main id="main">
          <Header openGuide={setGuideSection} />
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
