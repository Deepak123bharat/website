import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

const Playback = createContext({ playing: true });
export const usePlayback = () => useContext(Playback);
const query = "(prefers-reduced-motion: reduce)";

export function PlaybackProvider({ children }) {
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && !!window.matchMedia?.(query).matches);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia?.(query);
    const update = () => setReduced(preference.matches);
    preference?.addEventListener("change", update);
    return () => preference?.removeEventListener("change", update);
  }, []);
  const playing = !paused && !reduced;
  return (
    <Playback.Provider value={{ playing, reduced, toggle: () => setPaused(value => !value) }}>
      <MotionConfig reducedMotion={playing ? "user" : "always"}>
        <div data-playback={playing ? "playing" : "paused"}>{children}</div>
      </MotionConfig>
    </Playback.Provider>
  );
}

export const artUrl = name => `${process.env.PUBLIC_URL || ""}/anime/${name}`;

export function Artwork({ scene, gif, poster, alt = "", loading = "lazy", imageRef, ...props }) {
  const { playing } = usePlayback();
  const still = poster || artUrl(scene + ".png");
  return <picture className="artwork">
    <source media={query} srcSet={still} />
    <img {...props} ref={imageRef} alt={alt} loading={loading} draggable="false"
      src={playing ? (gif || artUrl(scene + ".gif")) : still} />
  </picture>;
}
