export function EventsSkeleton({ count = 4 }) {
  return (
    <div className="skeleton-list" role="status" aria-live="polite" aria-label="Loading events">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-row">
          <div className="skeleton-block skeleton-line--short" />
          <div className="skeleton-block skeleton-line" />
        </div>
      ))}
    </div>
  );
}

export function StateBanner({ variant = 'info', title, children, action = null }) {
  return (
    <div
      className={`state-banner state-banner--${variant}`}
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
    >
      <div className="state-banner-body">
        {title && <div className="state-banner-title">{title}</div>}
        {children && <div className="state-banner-text">{children}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
