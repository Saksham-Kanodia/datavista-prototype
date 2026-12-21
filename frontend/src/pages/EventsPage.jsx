import { useEffect, useMemo, useState } from 'react';
import { fetchEvents } from '../api/eventsApi.js';
import { EVENT_CATEGORIES } from '../data/events.js';
import EventRow from '../components/EventRow.jsx';
import { EventsSkeleton, StateBanner } from '../components/StateNotice.jsx';

const STATUS_FILTERS = [
  { value: 'all', label: 'All statuses' },
  { value: 'open', label: 'Open' },
  { value: 'full', label: 'Full' },
  { value: 'closed', label: 'Closed' }
];

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [source, setSource] = useState('sample');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('all');

  async function loadAllEvents({ forceSample = false } = {}) {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchEvents({ forceSample });
      setEvents(result.events);
      setSource(result.source);
    } catch (err) {
      setError(err.message || 'Unable to fetch events from the configured API.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    const term = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || event.status === selectedStatus;
      const matchesQuery =
        !term ||
        event.title.toLowerCase().includes(term) ||
        event.category.toLowerCase().includes(term) ||
        event.venue.toLowerCase().includes(term) ||
        event.shortDescription.toLowerCase().includes(term);

      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [events, query, selectedCategory, selectedStatus]);

  function resetFilters() {
    setQuery('');
    setSelectedCategory('All');
    setSelectedStatus('all');
  }

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'All' || selectedStatus !== 'all';

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Events</h1>
          <p className="page-hero-lead">
            Scannable lineup of sample DATAVISTA sessions across open, full, and closed registration states.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-controls" role="search" aria-label="Filter DATAVISTA events">
            <div className="catalog-controls-top">
              <div className="form-field">
                <label htmlFor="event-search" className="form-label">
                  Search events
                </label>
                <input
                  id="event-search"
                  type="search"
                  className="form-input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Title, category, or venue"
                />
              </div>

              <div className="form-field">
                <label htmlFor="status-select" className="form-label">
                  Registration status
                </label>
                <select
                  id="status-select"
                  className="form-select"
                  value={selectedStatus}
                  onChange={(event) => setSelectedStatus(event.target.value)}
                >
                  {STATUS_FILTERS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-row" role="group" aria-label="Filter by category">
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  className={`filter-tab${selectedCategory === category ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {source === 'sample' && !loading && !error && (
            <div style={{ marginBottom: '24px' }}>
              <StateBanner variant="info" title="Sample event data">
                Configure <code>VITE_API_BASE_URL</code> to load live events from the Render API.
              </StateBanner>
            </div>
          )}

          {loading ? (
            <EventsSkeleton count={6} />
          ) : error ? (
            <StateBanner
              variant="error"
              title="Could not load events from the API"
              action={
                <div className="registration-actions">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => loadAllEvents()}
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    className="btn btn-dark btn-sm"
                    onClick={() => loadAllEvents({ forceSample: true })}
                  >
                    Use sample data
                  </button>
                </div>
              }
            >
              {error}
            </StateBanner>
          ) : filteredEvents.length === 0 ? (
            <div className="empty-state" role="status" aria-live="polite">
              <h2 className="empty-state-title">No matching events</h2>
              <p className="empty-state-text">
                No sample events match your search or filters. Clear them to view the full lineup.
              </p>
              <button type="button" className="btn btn-primary btn-sm" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="results-bar">
                <span className="tabular-nums" aria-live="polite">
                  Showing {filteredEvents.length} of {events.length} events
                </span>
                {hasActiveFilters && (
                  <button type="button" className="btn btn-text" onClick={resetFilters}>
                    Clear filters
                  </button>
                )}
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
                {filteredEvents.map((event, idx) => (
                  <EventRow key={event.id} event={event} index={idx} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
