import { useState } from 'react';

const HERO_SAMPLE_PHOTO = '/src/assets/images/gallery_edition_stage_1797847394894.jpg';

export default function DataGraphic() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="hero-plate">
      <div className="hero-plate-frame">
        {imageFailed ? (
          <svg
            className="hero-plate-svg"
            viewBox="0 0 640 480"
            role="img"
            aria-label="Restrained geometric grid representing structured data lines on charcoal."
          >
            <rect width="640" height="480" fill="#151719" />
            <g stroke="#f2efe9" strokeOpacity="0.14" strokeWidth="1">
              <line x1="80" y1="0" x2="80" y2="480" />
              <line x1="200" y1="0" x2="200" y2="480" />
              <line x1="320" y1="0" x2="320" y2="480" />
              <line x1="440" y1="0" x2="440" y2="480" />
              <line x1="560" y1="0" x2="560" y2="480" />
              <line x1="0" y1="120" x2="640" y2="120" />
              <line x1="0" y1="240" x2="640" y2="240" />
              <line x1="0" y1="360" x2="640" y2="360" />
            </g>
            <g fill="#f2efe9" fillOpacity="0.2">
              <rect x="96" y="290" width="24" height="110" />
              <rect x="136" y="240" width="24" height="160" />
              <rect x="216" y="180" width="24" height="220" />
              <rect x="256" y="260" width="24" height="140" />
              <rect x="336" y="130" width="24" height="270" fill="#d93b2b" fillOpacity="1" />
              <rect x="376" y="210" width="24" height="190" />
              <rect x="456" y="250" width="24" height="150" />
              <rect x="496" y="190" width="24" height="210" />
            </g>
          </svg>
        ) : (
          <img
            src={HERO_SAMPLE_PHOTO}
            alt="Monochrome auditorium stage prepared for a college data and design symposium (sample photo)."
            className="hero-plate-img"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        )}
        <div className="hero-plate-crosshair" aria-hidden="true">
          <span className="hero-plate-tick" />
        </div>
      </div>
      <figcaption className="hero-plate-meta">
        <span>Sample auditorium study</span>
        <span>01 / Plate</span>
      </figcaption>
    </figure>
  );
}
