import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchEvents } from '../api/eventsApi.js';
import { EVENT_STATUS_LABELS } from '../data/events.js';
import { SAMPLE_BASELINE_PARTICIPANTS } from '../data/participants.js';
import { useDemo } from '../context/DemoContext.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

function formatSavedDate(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(isoString));
  } catch {
    return 'Demo entry';
  }
}

export default function OrganizerPage() {
  const { registrations } = useDemo();
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('data-sprint');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadOrganizerEvents({ forceSample = false } = {}) {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchEvents({ forceSample });
      setEvents(result.events);
      if (result.events.length > 0) {
        setSelectedEventId((current) =>
          result.events.some((ev) => ev.id === current) ? current : result.events[0].id
        );
      }
    } catch (err) {
      setError(err.message || 'Unable to load event list.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrganizerEvents();
  }, []);

  const selectedEvent = events.find((event) => event.id === selectedEventId) || null;

  const roster = useMemo(() => {
    const baseline = SAMPLE_BASELINE_PARTICIPANTS[selectedEventId] || [];
    const localDemoEntries = registrations.filter((entry) => entry.eventId === selectedEventId);
    const combined = [...localDemoEntries, ...baseline];

    const term = searchTerm.trim().toLowerCase();
    if (!term) return combined;

    return combined.filter(
      (person) =>
        String(person.participantName || '').toLowerCase().includes(term) ||
        String(person.participantEmail || '').toLowerCase().includes(term)
    );
  }, [registrations, searchTerm, selectedEventId]);

  const demoCountForEvent = useMemo(
    () => registrations.filter((entry) => entry.eventId === selectedEventId).length,
    [registrations, selectedEventId]
  );

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Organizer Roster</h1>
          <p className="page-hero-lead">
            Demo Organizer View. Student demo registrations created in this same browser appear at the top of the matching event roster.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '28px' }}>
            <StateBanner variant="info" title="Demo Organizer View — local preview only">
              No organizer credentials are required in this prototype. Baseline rows are marked Sample, and registrations you submit as the Demo Student are marked Demo Student.
            </StateBanner>
          </div>

          {loading ? (
            <div className="skeleton-block skeleton-line" style={{ height: '48px', width: '100%' }} />
          ) : error ? (
            <StateBanner
              variant="error"
              title="Could not load events for organizer view"
              action={
                <div className="registration-actions">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => loadOrganizerEvents()}
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    className="btn btn-dark btn-sm"
                    onClick={() => loadOrganizerEvents({ forceSample: true })}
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
              <div className="organizer-controls">
                <div className="form-field">
                  <label htmlFor="organizer-event-select" className="form-label">
                    Select event
                  </label>
                  <select
                    id="organizer-event-select"
                    className="form-select"
                    value={selectedEventId}
                    onChange={(event) => setSelectedEventId(event.target.value)}
                  >
                    {events.map((event) => {
                      const localCount = registrations.filter(
                        (entry) => entry.eventId === event.id
                      ).length;
                      return (
                        <option key={event.id} value={event.id}>
                          {event.title} ({EVENT_STATUS_LABELS[event.status] || 'Open'}
                          {localCount > 0 ? ` · ${localCount} demo added` : ''})
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="organizer-search" className="form-label">
                    Filter participants
                  </label>
                  <input
                    id="organizer-search"
                    type="search"
                    className="form-input"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search name or email"
                  />
                </div>
              </div>

              {selectedEvent && (
                <div className="organizer-summary">
                  <div className="summary-metric">
                    <span className="summary-label">Event status</span>
                    <span className={`summary-value status-text--${selectedEvent.status}`}>
                      {EVENT_STATUS_LABELS[selectedEvent.status] || 'Open'}
                    </span>
                  </div>
                  <div className="summary-metric">
                    <span className="summary-label">Listed rows</span>
                    <span className="summary-value">{roster.length}</span>
                  </div>
                  <div className="summary-metric">
                    <span className="summary-label">Demo student entries</span>
                    <span className="summary-value">{demoCountForEvent}</span>
                  </div>
                </div>
              )}

              {roster.length === 0 ? (
                <div className="empty-state" role="status">
                  <h2 className="empty-state-title">No participants listed</h2>
                  <p className="empty-state-text">
                    {searchTerm.trim()
                      ? 'No roster entries match your search query.'
                      : 'This event has no sample or demo student registrations yet.'}
                  </p>
                  {selectedEvent && (
                    <Link to={`/events/${selectedEvent.id}`} className="btn btn-primary btn-sm">
                      Open {selectedEvent.title}
                    </Link>
                  )}
                </div>
              ) : (
                <div className="table-scroll">
                  <table className="roster-table">
                    <caption className="sr-only">
                      Participant roster for {selectedEvent?.title || 'selected event'}
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Participant</th>
                        <th scope="col">Email</th>
                        <th scope="col">Source</th>
                        <th scope="col">Status</th>
                        <th scope="col">Recorded</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roster.map((entry) => (
                        <tr key={entry.id}>
                          <td>
                            <strong>{entry.participantName}</strong>
                          </td>
                          <td>{entry.participantEmail}</td>
                          <td>
                            {entry.source === 'demo-student' ? 'Demo Student' : 'Sample'}
                          </td>
                          <td className="status-text status-text--open">Confirmed</td>
                          <td className="tabular-nums">{formatSavedDate(entry.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
