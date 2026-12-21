import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Page Not Found</h1>
          <p className="page-hero-lead">
            The route you opened does not exist in this DATAVISTA prototype.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="registration-actions">
            <Link to="/" className="btn btn-primary">
              Go Home
            </Link>
            <Link to="/events" className="btn btn-outline-light">
              Browse Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
