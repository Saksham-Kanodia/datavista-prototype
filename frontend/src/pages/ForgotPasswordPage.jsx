import { useState } from 'react';
import { Link } from 'react-router-dom';
import { StateBanner } from '../components/StateNotice.jsx';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [checked, setChecked] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Enter an email address to validate the reset form.');
      setChecked(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email format, such as name@college.edu.');
      setChecked(false);
      return;
    }

    setError('');
    setChecked(true);
  }

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Reset Password</h1>
          <p className="page-hero-lead">
            Interface preview for password recovery. No emails are sent by this frontend prototype.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="auth-layout">
            <div className="auth-panel">
              {checked && (
                <StateBanner variant="info" title="No email was sent">
                  Your email format looks valid, but password reset delivery is not connected yet. Return to Sign In and use <strong>Continue as Demo Student</strong> to explore the prototype.
                </StateBanner>
              )}

              <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="reset-email" className="form-label">
                    Email address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    autoComplete="email"
                    className="form-input"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'reset-email-error' : 'reset-email-hint'}
                    placeholder="name@college.edu"
                  />
                  <span id="reset-email-hint" className="form-hint">
                    This prototype validates the email format locally and does not send emails.
                  </span>
                  {error && (
                    <span id="reset-email-error" className="form-error" role="alert">
                      {error}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-dark">
                  Preview Reset Request
                </button>
              </form>

              <div className="auth-links">
                <Link to="/login">Back to Sign In</Link>
                <Link to="/events">Explore Events</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
