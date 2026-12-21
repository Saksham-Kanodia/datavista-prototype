import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { fetchEventById } from '../api/eventsApi.js';
import { EVENT_STATUS_LABELS } from '../data/events.js';
import { useDemo } from '../context/DemoContext.jsx';
import EventArtwork from '../components/EventArtwork.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

export default function EventDetailPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { session, isRegisteredForEvent, registerForEvent, storageNotice } = useDemo();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function loadDetail({ forceSample = false } = {}) {
    setLoading(true);
    setError(null);
    setNotFound(false);
    setFeedback(null);
    try {
      const result = await fetchEventById(eventId, { forceSample });
      setEvent(result.event);
    } catch (err) {
      if (err.status === 404) {
        setNotFound(true);
      } else {
        setError(err.message || 'Unable to load this event right now.');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  const registered = event ? isRegisteredForEvent(event.id) : false;

  function handleRegisterClick() {
    if (!event) return;

    if (!session) {
      const returnPath = `/events/${event.id}`;
      navigate(`/login?next=${encodeURIComponent(returnPath)}`, {
        state: { from: returnPath, reason: 'register', eventTitle: event.title }
      });
      return;
    }

    const result = registerForEvent(event);
    if (result.ok) {
      setFeedback({
        variant: 'success',
        title: 'Registration confirmed (demo)',
        text: `${event.title} has been saved under ${session.name} in this browser. It now appears in My Registrations and the Demo Organizer View.`
      });
    } else {
      setFeedback({
        variant: result.reason === 'duplicate' ? 'info' : 'error',
        title: result.reason === 'duplicate' ? 'Already registered' : 'Could not register',
        text: result.message
      });
    }
  }

  if (loading) {
    return (
      <>
        <section className="page-hero print-surface">
          <div className="container">
            <Link to="/events" className="breadcrumb">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Events
            </Link>
            <h1 className="page-hero-title">Loading event details…</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="skeleton-block skeleton-media" style={{ maxWidth: '720px' }} />
          </div>
        </section>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <section className="page-hero print-surface">
          <div className="container">
            <Link to="/events" className="breadcrumb">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Events
            </Link>
            <h1 className="page-hero-title">Event not found</h1>
            <p className="page-hero-lead">
              We could not find a sample event matching <code>{eventId}</code>.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h2 className="empty-state-title">Return to the event directory</h2>
              <p className="empty-state-text">
                Select one of the available DATAVISTA sample events to inspect its schedule, rules, and demo registration flow.
              </p>
              <Link to="/events" className="btn btn-primary">
                Browse Events
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error || !event) {
    return (
      <>
        <section className="page-hero print-surface">
          <div className="container">
            <Link to="/events" className="breadcrumb">
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Events
            </Link>
            <h1 className="page-hero-title">Could not load event</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <StateBanner
              variant="error"
              title="API request failed"
              action={
                <div className="registration-actions">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => loadDetail()}
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    className="btn btn-dark btn-sm"
                    onClick={() => loadDetail({ forceSample: true })}
                  >
                    Load sample event
                  </button>
                </div>
              }
            >
              {error}
            </StateBanner>
          </div>
        </section>
      </>
    );
  }

  const statusLabel = EVENT_STATUS_LABELS[event.status] || 'Open';

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <Link to="/events" className="breadcrumb">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Events
          </Link>
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">{event.title}</h1>
          <p className="page-hero-lead">
            {event.category} · {statusLabel} — {event.shortDescription}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {storageNotice && (
            <div style={{ marginBottom: '24px' }}>
              <StateBanner variant="info" title="Browser storage notice">
                {storageNotice}
              </StateBanner>
            </div>
          )}

          {feedback && (
            <div style={{ marginBottom: '28px' }}>
              <StateBanner
                variant={feedback.variant}
                title={feedback.title}
                action={
                  feedback.variant === 'success' ? (
                    <Link to="/my-registrations" className="btn btn-dark btn-sm">
                      View My Registrations
                    </Link>
                  ) : null
                }
              >
                {feedback.text}
              </StateBanner>
            </div>
          )}

          <div className="detail-layout">
            <div>
              <div className="detail-artwork-wrap">
                <EventArtwork
                  src={event.artwork}
                  alt={event.artworkAlt}
                  variant={event.artworkVariant}
                  label={`${event.category} · Sample image`}
                  wide
                />
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Overview</h2>
                <p className="detail-prose">{event.description}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Schedule</h2>
                {event.schedule && event.schedule.length > 0 ? (
                  <ul className="schedule-list">
                    {event.schedule.map((slot, index) => (
                      <li key={index} className="schedule-row">
                        <span className="schedule-time">{slot.time}</span>
                        <span>{slot.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="detail-prose">Schedule outline will be added with final event copy.</p>
                )}
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Eligibility</h2>
                <p className="detail-prose">{event.eligibility}</p>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">Rules &amp; Guidelines</h2>
                {event.rules && event.rules.length > 0 ? (
                  <ul className="rules-list">
                    {event.rules.map((rule, index) => (
                      <li key={index}>{rule}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="detail-prose">Final rules will be published by the organizing committee.</p>
                )}
              </div>
            </div>

            <aside className="detail-sidebar" aria-label="Registration summary">
              <div className="detail-fact-list">
                <div className="detail-fact">
                  <span className="detail-fact-label">Status</span>
                  <span className={`detail-fact-value status-text status-text--${event.status}`}>
                    {statusLabel}
                  </span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Date &amp; Time</span>
                  <span className="detail-fact-value">{event.date}</span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Venue</span>
                  <span className="detail-fact-value">{event.venue}</span>
                </div>
                <div className="detail-fact">
                  <span className="detail-fact-label">Format</span>
                  <span className="detail-fact-value">
                    {event.format} · {event.duration}
                  </span>
                </div>
              </div>

              {event.status === 'open' ? (
                registered ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <StateBanner variant="success" title="Already registered">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        Saved in this browser for {session.name}.
                      </span>
                    </StateBanner>
                    <Link to="/my-registrations" className="btn btn-dark">
                      View My Registrations
                    </Link>
                    <Link to="/organizer" className="btn btn-outline-light">
                      Check Organizer Roster
                    </Link>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleRegisterClick}
                    >
                      Register
                    </button>
                    <p className="form-hint">
                      {session
                        ? `Signed in as ${session.name}. Clicking Register saves a demo entry locally.`
                        : 'Signed out? You will be taken to sign in and returned right back to this event.'}
                    </p>
                  </div>
                )
              ) : event.status === 'full' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button type="button" className="btn btn-outline-light" disabled>
                    Registration Full
                  </button>
                  <p className="form-hint">
                    This sample event demonstrates the full-capacity state. No additional demo seats are open.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button type="button" className="btn btn-outline-light" disabled>
                    Registration Closed
                  </button>
                  <p className="form-hint">
                    This sample event demonstrates the closed-deadline state.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
