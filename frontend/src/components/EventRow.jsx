import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENT_STATUS_LABELS } from '../data/events.js';

export default function EventRow({ event, index, compact = false }) {
  const statusLabel = EVENT_STATUS_LABELS[event.status] || 'Open';
  const num = String(index + 1).padStart(2, '0');

  return (
    <article className={`event-row${compact ? ' event-row--compact' : ''}`}>
      <span className="event-row-index" aria-hidden="true">
        {num}
      </span>

      <div className="event-row-main">
        <h3 className="event-row-title">
          <Link to={`/events/${event.id}`}>{event.title}</Link>
        </h3>
        {!compact && (
          <p className="event-row-sub">
            {event.category} — {event.shortDescription}
          </p>
        )}
      </div>

      <span className="event-row-meta">{event.date}</span>
      <span className="event-row-meta">{event.venue}</span>

      <span className={`status-text status-text--${event.status}`}>
        {statusLabel}
      </span>

      <Link
        to={`/events/${event.id}`}
        className="event-row-action"
        aria-label={`View details for ${event.title}`}
      >
        Details
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
