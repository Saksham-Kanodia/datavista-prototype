import { useState } from 'react';

export default function EventArtwork({
  src,
  alt,
  variant = 'bars',
  label = 'Sample artwork',
  wide = false
}) {
  const [failed, setFailed] = useState(false);
  const wrapperClass = `event-artwork${wide ? ' event-artwork--wide' : ''}`;

  if (!src || failed) {
    return (
      <div className={wrapperClass} role="img" aria-label={alt}>
        <div className="artwork-fallback">
          {variant === 'grid' ? (
            <div className="artwork-fallback-grid" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, idx) => (
                <span key={idx} />
              ))}
            </div>
          ) : (
            <div className="artwork-fallback-bars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span key={idx} />
              ))}
            </div>
          )}
          <span className="artwork-fallback-label">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <img
        src={src}
        alt={alt}
        className="event-artwork-img"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
