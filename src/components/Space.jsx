import { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from "../LanguageContext";
import "./Space.css";

const photos = Array.from({ length: 11 }, (_, i) => `/photos/space-${i + 1}.jpeg`);

export default function Space() {
  const { content } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dragStart, setDragStart] = useState(null);
  const [dragDelta, setDragDelta] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const imageRef = useRef(null);

  const go = useCallback(
    (dir) => {
      setDirection(dir);
      setCurrent((c) => (c + dir + photos.length) % photos.length);
    },
    []
  );

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go]);

  // Drag / swipe handlers
  const onPointerDown = (e) => {
    setDragStart(e.clientX);
    setDragDelta(0);
  };

  const onPointerMove = (e) => {
    if (dragStart !== null) {
      setDragDelta(e.clientX - dragStart);
    }
    // Parallax mouse tracking
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    }
  };

  const onPointerUp = () => {
    if (Math.abs(dragDelta) > 60) {
      go(dragDelta < 0 ? 1 : -1);
    }
    setDragStart(null);
    setDragDelta(0);
  };

  const progress = ((current + 1) / photos.length) * 100;

  // Subtle parallax transform based on mouse position
  const parallaxStyle =
    dragStart === null
      ? {
          transform: `scale(1.05) translate(${(mousePos.x - 0.5) * -8}px, ${(mousePos.y - 0.5) * -8}px)`,
        }
      : { transform: `scale(1.05) translateX(${dragDelta * 0.3}px)` };

  return (
    <section id="mekan" className="section section--cream-dark">
      <div className="section-inner">
        <h2 className="section-title">{content.space.title}</h2>
      </div>

      <div
        className="space-slideshow"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        ref={imageRef}
      >
        <div className="space-image-wrap">
          <img
            src={photos[current]}
            alt={`Pasaj Zivo ${current + 1}`}
            key={current}
            className={`space-image ${direction > 0 ? "slide-from-right" : "slide-from-left"}`}
            draggable={false}
            style={parallaxStyle}
          />
        </div>

        <button className="space-arrow space-arrow--left" onClick={() => go(-1)} aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <button className="space-arrow space-arrow--right" onClick={() => go(1)} aria-label="Next">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M9 4l8 8-8 8" /></svg>
        </button>

        {/* Progress bar */}
        <div className="space-progress">
          <div className="space-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="space-meta">
        <span className="space-counter">{current + 1} / {photos.length}</span>
        <div className="space-thumbnails">
          {photos.map((src, i) => (
            <button
              key={i}
              className={`space-thumb ${i === current ? "active" : ""}`}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            >
              <img src={src} alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
