import { Link } from 'react-router-dom';
import { PAST_EDITIONS } from '../data/editions.js';
import { GALLERY_SLIDES } from '../data/gallery.js';
import GalleryCarousel from '../components/GalleryCarousel.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';

export default function EditionsPage() {
  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Past Gallery</h1>
          <p className="page-hero-lead">
            Explore past DATAVISTA editions by year. The gallery uses sample images for this prototype.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Gallery Highlights</h2>
            <p className="section-lead">
              One large image at a time. Use Previous and Next buttons, swipe on touch or pointer devices, or focus the gallery and press Left or Right arrow keys.
            </p>
          </div>
          <GalleryCarousel slides={GALLERY_SLIDES} label="Past DATAVISTA editions carousel" />
        </div>
      </section>

      <section className="section section--band">
        <div className="container">
          <div className="section-header">
            <p className="section-label">Archive by Year</p>
            <h2 className="section-title">Sample Highlights</h2>
          </div>

          {PAST_EDITIONS.map((edition) => {
            const items = GALLERY_SLIDES.filter((slide) => edition.galleryIds.includes(slide.id));

            return (
              <article key={edition.year} className="edition-block">
                <div className="edition-header">
                  <div className="edition-year">{edition.year}</div>
                  <div>
                    <h3 className="edition-title">{edition.title}</h3>
                    <p className="detail-prose">{edition.summary}</p>
                    <p className="form-hint" style={{ marginTop: '8px' }}>
                      {edition.note}
                    </p>
                  </div>
                </div>

                <div className="edition-highlights">
                  {edition.highlights.map((highlight) => (
                    <div key={highlight.label}>
                      <div className="highlight-label">{highlight.label}</div>
                      <div className="highlight-value">{highlight.value}</div>
                    </div>
                  ))}
                </div>

                {items.length > 0 && <GalleryGrid items={items} />}
              </article>
            );
          })}

          <div style={{ marginTop: '24px' }}>
            <Link to="/events" className="btn btn-dark">
              Explore Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
