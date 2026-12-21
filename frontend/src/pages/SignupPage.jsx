import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../api/supabaseClient.js';
import { StateBanner } from '../components/StateNotice.jsx';
import { useDemo } from '../context/DemoContext.jsx';

function getSafeReturnPath(searchParams) {
  const candidate = searchParams.get('next') || '/events';

  if (!candidate.startsWith('/') || candidate.startsWith('//')) {
    return '/events';
  }

  const destination = new URL(candidate, window.location.origin);

  if (destination.origin !== window.location.origin) {
    return '/events';
  }

  return `${destination.pathname}${destination.search}${destination.hash}`;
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
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleDemoContinue() {
    loginDemoStudent();
    navigate(returnPath, { replace: true });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    const nextErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    setFormMessage(null);

    if (Object.keys(nextErrors).length > 0) return;

    if (!supabase) {
      setFormMessage({
        variant: 'error',
        text: 'Account creation is not configured on this deployment.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: { full_name: trimmedName },
          emailRedirectTo: new URL('/login', window.location.origin).href,
        },
      });

      if (error) throw error;

      setFormMessage({
        variant: 'success',
        text: 'Check your inbox for the confirmation link.',
      });
    } catch (error) {
      setFormMessage({
        variant: 'error',
        text: error.message || 'Could not create your account. Try again.',
      });
    } finally {
      setPassword('');
      setConfirmPassword('');
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-hero print-surface">
        <div className="container">
          <div className="page-hero-rule" aria-hidden="true" />
          <h1 className="page-hero-title">Sign Up</h1>
          <p className="page-hero-lead">
            Create your DATAVISTA account and confirm your email address.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="auth-layout">
            <div className="auth-panel">
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={handleDemoContinue}
              >
                Continue as Demo Student
              </button>

              <div className="auth-divider">or create an account</div>

              {formMessage && (
                <StateBanner variant={formMessage.variant} title="Sign-up">
                  {formMessage.text}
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
                  />
                  {errors.password ? (
                    <span id="signup-password-error" className="form-error" role="alert">
                      {errors.password}
                    </span>
                  ) : (
                    <span id="signup-password-hint" className="form-hint">
                      Use a unique password with at least 8 characters.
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
                    aria-describedby={
                      errors.confirmPassword ? 'signup-confirm-error' : undefined
                    }
                  />
                  {errors.confirmPassword && (
                    <span id="signup-confirm-error" className="form-error" role="alert">
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-dark" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating account…' : 'Create account'}
                </button>
              </form>

              <div className="auth-links">
                <Link to={`/login?next=${encodeURIComponent(returnPath)}`}>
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