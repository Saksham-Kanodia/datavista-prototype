import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import EventArtwork from './EventArtwork.jsx';

export default function GalleryGrid({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [items.length, selectedIndex]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;
  const gridClass = `gallery-grid${items.length > 1 ? ' gallery-grid--pair' : ''}`;

  return (
    <>
      <div className={gridClass}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="gallery-tile"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Inspect sample image: ${item.title} (${item.year})`}
          >
            <div className="gallery-tile-frame">
              <EventArtwork
                src={item.image}
                alt={item.alt}
                variant={item.variant}
                label={`${item.year} · Sample`}
                wide
              />
            </div>
            <div className="gallery-tile-meta">
              <span>{item.category} · Sample image</span>
              <span>{item.year}</span>
            </div>
            <div className="gallery-tile-title">{item.title}</div>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-media">
              <EventArtwork
                src={activeItem.image}
                alt={activeItem.alt}
                variant={activeItem.variant}
                label={`${activeItem.year} · Sample`}
                wide
              />
            </div>
            <div className="lightbox-bar">
              <div>
                <div className="lightbox-title">
                  {activeItem.title} ({activeItem.year})
                </div>
                <p className="lightbox-caption">
                  Sample image — {activeItem.caption}
                </p>
              </div>
              <div className="carousel-controls">
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      aria-label="Previous image"
                      onClick={() =>
                        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
                      }
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      aria-label="Next image"
                      onClick={() => setSelectedIndex((prev) => (prev + 1) % items.length)}
                    >
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  aria-label="Close gallery preview"
                  onClick={() => setSelectedIndex(null)}
                >
                  <X size={16} aria-hidden="true" />
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
