import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDemo } from '../context/DemoContext.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

function getSafeReturnPath(searchParams) {
  const candidate = searchParams.get('next') || '/events';
  if (typeof candidate === 'string' && candidate.startsWith('/') && !candidate.startsWith('//')) {
    return candidate;
  }
  return '/events';
}

export default function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loginDemoStudent } = useDemo();
  const returnPath = getSafeReturnPath(searchParams);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState(null);

  function handleDemoContinue() {
    loginDemoStudent();
    navigate(returnPath, { replace: true });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter a display name to validate this form.';
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters for the preview validation check.';
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);

    // Clear password fields immediately; never store them in localStorage or state.
    setPassword('');
    setConfirmPassword('');

    if (Object.keys(nextErrors).length === 0) {
      setFormMessage(
        'Live account creation is not active in this prototype, no confirmation email was sent, and no password was saved. Click "Continue as Demo Student" to test event registration.'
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
          <h1 className="page-hero-title">Sign Up</h1>
          <p className="page-hero-lead">
            Email sign-up layout prepared for review while the team decides between personal or college learner email accounts.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="auth-layout">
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
                  Skip account creation and explore registration locally in this browser.
                </p>
              </div>

              <div className="auth-divider">or preview the registration form</div>

              {formMessage && (
                <StateBanner variant="info" title="Prototype sign-up notice">
                  {formMessage}
                </StateBanner>
              )}

              <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="signup-name" className="form-label">
                    Full name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    autoComplete="name"
                    className="form-input"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'signup-name-error' : undefined}
                    placeholder="Alex Sharma"
                  />
                  {errors.fullName && (
                    <span id="signup-name-error" className="form-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="signup-email" className="form-label">
                    Email address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    className="form-input"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'signup-email-error' : undefined}
                    placeholder="name@college.edu"
                  />
                  {errors.email && (
                    <span id="signup-email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="signup-password" className="form-label">
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    className="form-input"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'signup-password-error' : 'signup-password-hint'
                    }
                    placeholder="Preview only — minimum 8 characters"
                  />
                  <span id="signup-password-hint" className="form-hint">
                    Do not use a real password. Password fields are cleared on submit and never saved.
                  </span>
                  {errors.password && (
                    <span id="signup-password-error" className="form-error" role="alert">
                      {errors.password}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="signup-confirm" className="form-label">
                    Confirm password
                  </label>
                  <input
                    id="signup-confirm"
                    type="password"
                    autoComplete="new-password"
                    className="form-input"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
                    placeholder="Re-enter sample password"
                  />
                  {errors.confirmPassword && (
                    <span id="signup-confirm-error" className="form-error" role="alert">
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-dark">
                  Validate Sign-Up Form
                </button>
              </form>

              <div className="auth-links">
                <Link
                  to={`/login${searchParams.get('next') ? `?next=${encodeURIComponent(searchParams.get('next'))}` : ''}`}
                >
                  Already have an account? Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
