import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../api/supabaseClient.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDemo } from '../context/DemoContext.jsx';
import { StateBanner } from '../components/StateNotice.jsx';

function getSafeReturnPath(searchParams, locationState) {
  const candidate = searchParams.get('next') || locationState?.from || '/events';
  if (typeof candidate !== 'string' || !candidate.startsWith('/') || candidate.startsWith('//')) {
    return '/events';
  }
  const target = new URL(candidate, window.location.origin);
  return target.origin === window.location.origin ? target.pathname + target.search + target.hash : '/events';
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { session, loginDemoStudent, logoutDemo } = useDemo();
  const { accountSession, authReady } = useAuth();

  const returnPath = getSafeReturnPath(searchParams, location.state);
  const eventTitle = location.state?.eventTitle;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleDemoContinue() {
    loginDemoStudent();
    navigate(returnPath, { replace: true });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || !authReady) return;
    const nextErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email format, such as student@college.edu.';
    }

    if (!password) {
      nextErrors.password = 'Enter your password.';
    }

    setErrors(nextErrors);
    setFormMessage(null);
    if (Object.keys(nextErrors).length > 0) return;

    if (!supabase) {
      setFormMessage('Login is not configured on this deployment.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        setFormMessage(
          error.code === 'email_not_confirmed'
            ? 'Confirm your email using the link in your inbox, then try again.'
            : 'Could not log in. Check your email and password and try again.'
        );
        return;
      }
      if (session) logoutDemo();
      navigate('/', { replace: true, state: { loginSucceeded: true } });
    } catch {
      setFormMessage('Login is temporarily unavailable. Try again in a moment.');
    } finally {
      setPassword('');
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Login</h1>
          <p className="page-hero-lead">
            {eventTitle
              ? `Log in to DATAVISTA, then return to ${eventTitle}.`
              : 'Log in with the email address you used to create your DATAVISTA account.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="auth-layout">
            {accountSession ? (
              <div className="auth-panel">
                <StateBanner variant="success" title="Logged in">
                  You’re logged in as {accountSession.user.email}.
                </StateBanner>
                <Link to={returnPath} className="btn btn-primary">
                  Continue
                </Link>
              </div>
            ) : (
              <div className="auth-panel">
                {session && (
                  <StateBanner variant="info" title="Demo session active">
                    You can still log in below with your DATAVISTA account.
                  </StateBanner>
                )}

                {formMessage && (
                  <StateBanner variant="error" title="Login">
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
                      aria-describedby={errors.password ? 'login-password-error' : undefined}
                    />
                    {errors.password && (
                      <span id="login-password-error" className="form-error" role="alert">
                        {errors.password}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn-dark" disabled={!authReady || isSubmitting}>
                    {isSubmitting ? 'Logging in…' : 'Login'}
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

                <div className="auth-divider">or explore the demo</div>
                <button type="button" className="btn btn-outline-light" onClick={handleDemoContinue}>
                  Continue as Demo Student
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
