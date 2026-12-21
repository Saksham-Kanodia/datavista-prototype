import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../context/DemoContext.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

function formatTimestamp(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(isoString));
  } catch {
    return 'Saved locally';
  }
}

export default function MyRegistrationsPage() {
  const { session, registrations, loginDemoStudent, cancelRegistration } = useDemo();
  const [notice, setNotice] = useState(null);

  const userRegistrations = session
    ? registrations.filter((entry) => entry.userId === session.id)
    : [];

  function handleCancel(eventId, eventTitle) {
    cancelRegistration(eventId);
    setNotice(`Removed demo registration for ${eventTitle} from this browser.`);
  }

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">My Registrations</h1>
          <p className="page-hero-lead">
            Events registered as the Demo Student are saved in your browser so they persist across refreshes and appear in the Demo Organizer View.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!session ? (
            <div className="empty-state">
              <h2 className="empty-state-title">Sign in to view your demo registrations</h2>
              <p className="empty-state-text">
                Continue as a Demo Student to see saved events, register for open sessions, and test duplicate prevention.
              </p>
              <div className="registration-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => loginDemoStudent()}
                >
                  Continue as Demo Student
                </button>
                <Link to="/login?next=/my-registrations" className="btn btn-outline-light">
                  Go to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <>
              {notice && (
                <div style={{ marginBottom: '24px' }}>
                  <StateBanner variant="info" title="Updated">
                    {notice}
                  </StateBanner>
                </div>
              )}

              <div className="results-bar">
                <span>
                  Signed in as <strong>{session.name}</strong> ({session.email})
                </span>
                <span className="tabular-nums">
                  {userRegistrations.length}{' '}
                  {userRegistrations.length === 1 ? 'registration' : 'registrations'} saved
                </span>
              </div>

              {userRegistrations.length === 0 ? (
                <div className="empty-state">
                  <h2 className="empty-state-title">No demo registrations yet</h2>
                  <p className="empty-state-text">
                    Browse the Events directory, open an event marked Open, and click Register to save it here.
                  </p>
                  <Link to="/events" className="btn btn-primary">
                    Explore Events
                  </Link>
                </div>
              ) : (
                <div className="registration-list">
                  {userRegistrations.map((entry) => (
                    <article key={entry.id} className="registration-row">
                      <div>
                        <div className="featured-meta-line" style={{ marginBottom: '6px' }}>
                          <span>{entry.eventCategory || 'Event'}</span>
                          <span aria-hidden="true">·</span>
                          <span className="status-text status-text--open">
                            Confirmed (Demo)
                          </span>
                        </div>
                        <h2 className="registration-title">
                          <Link to={`/events/${entry.eventId}`}>{entry.eventTitle}</Link>
                        </h2>
                        <p className="form-hint" style={{ marginTop: '6px' }}>
                          {entry.eventDate} · {entry.eventVenue}
                        </p>
                      </div>

                      <div className="form-hint tabular-nums">
                        <div>Saved {formatTimestamp(entry.createdAt)}</div>
                        <div>Ref: {entry.id}</div>
                      </div>

                      <div className="registration-actions">
                        <Link to={`/events/${entry.eventId}`} className="btn btn-outline-light btn-sm">
                          View event
                        </Link>
                        <button
                          type="button"
                          className="btn btn-outline-light btn-sm"
                          onClick={() => handleCancel(entry.eventId, entry.eventTitle)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div style={{ marginTop: '36px' }}>
                <StateBanner
                  variant="info"
                  title="Verify in Organizer View"
                  action={
                    <Link to="/organizer" className="btn btn-dark btn-sm">
                      Open Demo Organizer View
                    </Link>
                  }
                >
                  Open the Demo Organizer View in this same browser to confirm your saved entries appear in that event&apos;s participant roster.
                </StateBanner>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
