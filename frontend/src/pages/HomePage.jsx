import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchEvents } from '../api/eventsApi.js';
import { EVENT_STATUS_LABELS } from '../data/events.js';
import { GALLERY_SLIDES } from '../data/gallery.js';
import DataGraphic from '../components/DataGraphic.jsx';
import EventArtwork from '../components/EventArtwork.jsx';
import EventRow from '../components/EventRow.jsx';
import GalleryCarousel from '../components/GalleryCarousel.jsx';
import { EventsSkeleton, StateBanner } from '../components/StateNotice.jsx';

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadHomeEvents({ forceSample = false } = {}) {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchEvents({ forceSample });
      setEvents(result.events);
    } catch (err) {
      setError(err.message || 'Unable to load events right now.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHomeEvents();
  }, []);

  const featuredEvent = events.find((item) => item.featured) || events[0] || null;
  const compactLineup = events.slice(0, 4);

  return (
    <>
      <section className="hero print-surface" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-rule" aria-hidden="true" />
            <h1 id="hero-heading" className="hero-title">
              DATAVISTA
            </h1>
            <p className="hero-lead">
              College data and design showcase — prototype lineup and registration preview.
            </p>
            <div className="hero-actions">
              <Link to="/events" className="btn btn-primary">
                Explore Events
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/editions" className="btn btn-outline-dark">
                Past Gallery
              </Link>
            </div>
          </div>

          <DataGraphic />
        </div>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <p className="section-label">Sample Program</p>
              <h2 id="featured-heading" className="section-title">
                Featured Event
              </h2>
            </div>
            <Link to="/events" className="btn btn-outline-light btn-sm">
              All events
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <EventsSkeleton count={4} />
          ) : error ? (
            <StateBanner
              variant="error"
              title="Could not reach the events API"
              action={
                <div className="registration-actions">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => loadHomeEvents()}
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    className="btn btn-dark btn-sm"
                    onClick={() => loadHomeEvents({ forceSample: true })}
                  >
                    Use sample data
                  </button>
                </div>
              }
            >
              {error}
            </StateBanner>
          ) : (
            <>
              {featuredEvent && (
                <article className="featured-event">
                  <Link
                    to={`/events/${featuredEvent.id}`}
                    className="featured-event-link"
                    aria-label={`View details for ${featuredEvent.title}`}
                  >
                    <EventArtwork
                      src={featuredEvent.artwork}
                      alt={featuredEvent.artworkAlt}
                      variant={featuredEvent.artworkVariant}
                      label="Sample image"
                      wide
                    />
                  </Link>

                  <div className="featured-event-body">
                    <div className="featured-meta-line">
                      <span>{featuredEvent.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredEvent.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`status-text status-text--${featuredEvent.status}`}>
                        {EVENT_STATUS_LABELS[featuredEvent.status] || 'Open'}
                      </span>
                    </div>

                    <h3 className="featured-title">
                      <Link to={`/events/${featuredEvent.id}`}>{featuredEvent.title}</Link>
                    </h3>

                    <p className="featured-desc">{featuredEvent.shortDescription}</p>
                    <p className="form-hint">{featuredEvent.venue}</p>

                    <div style={{ paddingTop: '6px' }}>
                      <Link to={`/events/${featuredEvent.id}`} className="btn btn-dark">
                        View Event Details
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {compactLineup.length > 0 && (
                <div className="home-lineup-wrap">
                  <div className="lineup-subhead">
                    <h3>Event Lineup</h3>
                    <div className="registration-actions">
                      <Link to="/events" className="event-row-action">
                        All events
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      <Link to="/editions" className="event-row-action">
                        Past Gallery
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="ledger-columns" aria-hidden="true">
                    <span>No.</span>
                    <span>Event</span>
                    <span>Date</span>
                    <span>Venue</span>
                    <span>Status</span>
                    <span />
                  </div>

                  <div className="event-ledger">
                    {compactLineup.map((event, idx) => (
                      <EventRow key={event.id} event={event} index={idx} compact />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="section section--band" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="section-header section-header--split">
            <div>
              <h2 id="gallery-heading" className="section-title">
                Past Gallery
              </h2>
            </div>
            <Link to="/editions" className="btn btn-outline-light btn-sm">
              Past Gallery
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <GalleryCarousel slides={GALLERY_SLIDES} label="DATAVISTA home gallery preview" />
        </div>
      </section>
    </>
  );
}
