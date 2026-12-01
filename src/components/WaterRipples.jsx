import { useEffect } from "react";
import { usePlayback } from "./Artwork";

export default function WaterRipples() {
  const { playing } = usePlayback();
  useEffect(() => {
    if (!playing || !Element.prototype.animate) return;
    const ripples = new Set();
    let lastTime = -Infinity;
    let lastX = 0;
    let lastY = 0;

    const emit = event => {
      const tap = event.type === "pointerdown";
      if (!tap && (event.pointerType === "touch" || event.buttons)) return;
      const now = performance.now();
      if (!tap && (now - lastTime < 100 || Math.hypot(event.clientX - lastX, event.clientY - lastY) < 20)) return;
      if (ripples.size >= 10) return;
      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = now;

      const ring = document.createElement("span");
      ring.className = "water-ripple";
      ring.ariaHidden = "true";
      ring.style.left = lastX + "px";
      ring.style.top = lastY + "px";
      // Native dialogs occupy their own top layer. Keep their ripples in it, too.
      const surface = event.target.closest?.("dialog[open]") || document.body;
      surface.appendChild(ring);
      ripples.add(ring);
      const animation = ring.animate([
        { transform: "translate(-50%, -50%) scale(.17)", opacity: 0 },
        { offset: .14, opacity: .83 },
        { transform: `translate(-50%, -50%) scale(${tap ? 1.45 : 1})`, opacity: 0 },
      ], { duration: tap ? 900 : 740, easing: "cubic-bezier(.16,.55,.34,1)" });
      animation.onfinish = () => {
        ring.remove();
        ripples.delete(ring);
      };
    };
    window.addEventListener("pointermove", emit, { passive: true });
    window.addEventListener("pointerdown", emit, { passive: true });
    return () => {
      window.removeEventListener("pointermove", emit);
      window.removeEventListener("pointerdown", emit);
      ripples.forEach(ring => {
        ring.getAnimations().forEach(animation => animation.cancel());
        ring.remove();
      });
    };
  }, [playing]);
  return null;
}
