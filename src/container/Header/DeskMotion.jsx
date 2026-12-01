import { useEffect, useRef } from "react";

// Coordinates follow the 1080 × 720 desk illustration. This transform follows
// the tilt of the monitor so the original ink strokes stay aligned as they scroll.
const editor = { x: 242, y: 72, width: 297, height: 202, slope: -0.145 };

function sampleCode(image) {
  const strip = document.createElement("canvas");
  strip.width = editor.width;
  strip.height = editor.height;
  const ctx = strip.getContext("2d");
  if (!ctx) return null;
  ctx.translate(-editor.x, -editor.y);
  ctx.transform(1, -editor.slope, 0, 1, 0, editor.slope * editor.x);
  ctx.drawImage(image, 0, 0, 1080, 720);
  return strip;
}

function scrollEditor(ctx, strip, seconds) {
  ctx.save();
  ctx.translate(editor.x, editor.y);
  ctx.transform(1, editor.slope, 0, 1, 0, 0);
  ctx.beginPath();
  ctx.rect(0, 0, strip.width, strip.height);
  ctx.clip();
  // Advance a few lines, then dwell briefly, as if reading the next block.
  const cycle = seconds / 2.4;
  const progress = Math.min((cycle % 1) / 0.7, 1);
  const eased = progress * progress * (3 - 2 * progress);
  const offset = ((Math.floor(cycle) + eased) * 34) % strip.height;
  ctx.drawImage(strip, 0, -offset);
  ctx.drawImage(strip, 0, strip.height - offset);
  ctx.restore();
}

function drawSteam(ctx, seconds, x, phase) {
  const rise = (seconds / 3.8 + phase) % 1;
  const opacity = Math.sin(Math.PI * rise);
  const y = 380 - rise * 73;
  const drift = Math.sin(seconds * 1.4 + phase * Math.PI * 2) * 5;
  ctx.save();
  ctx.translate(x + drift + rise * 8, y);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-15, -13, 12, -23, 6 + drift, -36);
  ctx.bezierCurveTo(4, -43, -5, -48, -2, -55);
  ctx.lineCap = "round";
  ctx.lineWidth = 6 + rise * 3;
  ctx.strokeStyle = `rgba(255, 245, 224, ${opacity * 0.24})`;
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = `rgba(255, 253, 246, ${opacity * 0.72})`;
  ctx.stroke();
  ctx.restore();
}

export default function DeskMotion({ imageRef }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const ctx = canvas.getContext("2d");
    if (!image || !ctx) return;

    let strip;
    let frame = 0;
    let lastDraw = 0;
    let elapsed = 0;
    let visible = true;
    const draw = time => {
      if (time - lastDraw >= 1000 / 24) {
        if (lastDraw) elapsed += Math.min(time - lastDraw, 100) / 1000;
        lastDraw = time;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        scrollEditor(ctx, strip, elapsed);
        drawSteam(ctx, elapsed, 126, 0.2);
        drawSteam(ctx, elapsed, 144, 0.65);
      }
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      lastDraw = 0;
      if (strip && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const prepare = () => {
      if (!image.naturalWidth) return;
      strip = sampleCode(image);
      sync();
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer?.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    image.addEventListener("load", prepare);
    if (image.complete) prepare();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      image.removeEventListener("load", prepare);
      cancelAnimationFrame(frame);
    };
  }, [imageRef]);

  return <canvas className="desk-motion" ref={canvasRef} width="550" height="400" aria-hidden="true" />;
}
