import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDemo } from '../context/DemoContext.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

function getSafeReturnPath(searchParams, locationState) {
  const candidate = searchParams.get('next') || locationState?.from || '/events';
  if (typeof candidate === 'string' && candidate.startsWith('/') && !candidate.startsWith('//')) {
    return candidate;
  }
  return '/events';
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { session, loginDemoStudent, logoutDemo } = useDemo();

  const returnPath = getSafeReturnPath(searchParams, location.state);
  const eventTitle = location.state?.eventTitle;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState(null);

  function handleDemoContinue() {
    loginDemoStudent();
    navigate(returnPath, { replace: true });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter an email address to test form validation.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email format, such as student@college.edu.';
    }

    if (!password.trim()) {
      nextErrors.password = 'Enter a sample password to test validation.';
    }

    setErrors(nextErrors);

    // Never store or process passwords in this frontend prototype.
    setPassword('');

    if (Object.keys(nextErrors).length === 0) {
      setFormMessage(
        'Email and password sign-in is not connected yet, and your password was cleared without being stored. Use "Continue as Demo Student" below to complete the prototype flow.'
      );
    } else {
      setFormMessage(null);
    }
  }

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Sign In</h1>
          <p className="page-hero-lead">
            {eventTitle
              ? `Continue to return directly to ${eventTitle} and finish your demo registration.`
              : 'Review the email and password screen layout or continue immediately as a Demo Student.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="auth-layout">
            {session ? (
              <div className="auth-panel">
                <StateBanner variant="success" title="Currently signed in (demo)">
                  Active as {session.name} ({session.email}).
                </StateBanner>
                <div className="registration-actions">
                  <Link to={returnPath} className="btn btn-primary">
                    Continue
                  </Link>
                  <button type="button" className="btn btn-outline-light" onClick={logoutDemo}>
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-panel">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleDemoContinue}
                  >
                    Continue as Demo Student
                  </button>
                  <p className="form-hint">
                    Saves a local demo student profile in this browser so you can test event registration and the organizer roster with no credentials.
                  </p>
                </div>

                <div className="auth-divider">or preview the email form</div>

                {formMessage && (
                  <StateBanner variant="info" title="Prototype sign-in notice">
                    {formMessage}
                  </StateBanner>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <label htmlFor="login-email" className="form-label">
                      Email address
                    </label>
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="form-input"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'login-email-error' : undefined}
                      placeholder="name@college.edu"
                    />
                    {errors.email && (
                      <span id="login-email-error" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="login-password" className="form-label">
                      Password
                    </label>
                    <input
                      id="login-password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      className="form-input"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? 'login-password-error' : 'login-password-hint'
                      }
                      placeholder="Preview only — not stored"
                    />
                    <span id="login-password-hint" className="form-hint">
                      Do not enter a real password. This prototype does not collect or store passwords.
                    </span>
                    {errors.password && (
                      <span id="login-password-error" className="form-error" role="alert">
                        {errors.password}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn-dark">
                    Test Sign-In Form
                  </button>
                </form>

                <div className="auth-links">
                  <Link
                    to={`/signup${searchParams.get('next') ? `?next=${encodeURIComponent(searchParams.get('next'))}` : ''}`}
                  >
                    Create an account
                  </Link>
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
