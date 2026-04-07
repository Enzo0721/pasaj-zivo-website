import { useState } from "react";
import { useLanguage } from "../LanguageContext";
import "./Events.css";

export default function Events() {
  const { content } = useLanguage();
  const items = content.events.items;
  const [current, setCurrent] = useState(0);

  const go = (dir) => {
    setCurrent((c) => (c + dir + items.length) % items.length);
  };

  const event = items[current];

  return (
    <section id="etkinlikler" className="section section--cream">
      <div className="section-inner">
        <h2 className="section-title">{content.events.title}</h2>
      </div>

      <div className="slideshow">
        <div className="slideshow-left">
          <div className="slideshow-image-wrap">
            <img
              src={event.image}
              alt={event.caption || ""}
              key={current}
              className="slideshow-image"
            />
            <button className="slide-arrow slide-arrow--left" onClick={() => go(-1)} aria-label="Previous">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 4l-8 8 8 8" /></svg>
            </button>
            <button className="slide-arrow slide-arrow--right" onClick={() => go(1)} aria-label="Next">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 4l8 8-8 8" /></svg>
            </button>
          </div>
        </div>

        <div className="slideshow-right">
          <div className="slideshow-right-inner">
            {event.caption && (
              <p className="slideshow-caption" key={`cap-${current}`}>{event.caption}</p>
            )}

            <div className="slideshow-controls">
              <div className="slideshow-dots">
                {items.map((_, i) => (
                  <button
                    key={i}
                    className={`slideshow-dot ${i === current ? "active" : ""}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <span className="slideshow-counter">
                {current + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
