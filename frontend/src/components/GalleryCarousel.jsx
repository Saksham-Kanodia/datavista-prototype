import { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EventArtwork from './EventArtwork.jsx';

export default function GalleryCarousel({ slides, label = 'DATAVISTA sample gallery' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef(null);
  const total = slides.length;

  const goTo = useCallback(
    (nextIndex) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setActiveIndex(wrapped);
    },
    [total]
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(total - 1);
    }
  }

  function handlePointerDown(event) {
    pointerStartX.current = event.clientX;
  }

  function handlePointerUp(event) {
    if (pointerStartX.current === null) return;
    const delta = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  }

  if (total === 0) return null;

  const current = slides[activeIndex];
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="carousel-stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="carousel-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}: ${slide.title}`}
              aria-hidden={idx !== activeIndex}
            >
              <div className="carousel-slide-frame">
                <EventArtwork
                  src={slide.image}
                  alt={slide.alt}
                  variant={slide.variant}
                  label={`${slide.year} · Sample image`}
                  wide
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-bar">
        <div className="carousel-caption-block" aria-live="polite" aria-atomic="true">
          <span className="carousel-kicker">
            {formattedIndex} / {formattedTotal} — {current.year} · {current.category} · Sample image
          </span>
          <h3 className="carousel-title">{current.title}</h3>
          <p className="carousel-caption">{current.caption}</p>
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={handlePrev}
            aria-label="Previous image"
          >
            <ChevronLeft size={18} aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            className="carousel-btn"
            onClick={handleNext}
            aria-label="Next image"
          >
            <span>Next</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="carousel-progress" role="tablist" aria-label="Choose gallery image">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Show image ${idx + 1}: ${slide.title}`}
            className={`carousel-bar-step${idx === activeIndex ? ' is-active' : ''}`}
            onClick={() => goTo(idx)}
          />
        ))}
      </div>
    </section>
  );
}
