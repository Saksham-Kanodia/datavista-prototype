import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { supabase } from '../api/supabaseClient.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useDemo } from '../context/DemoContext.jsx';

const NAV_ITEMS = [
  { to: '/events', label: 'Events' },
  { to: '/editions', label: 'Past Gallery' },
  { to: '/my-registrations', label: 'My Registrations' },
  { to: '/organizer', label: 'Organizer' }
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { session, logoutDemo } = useDemo();
  const { accountSession } = useAuth();
  const [signOutError, setSignOutError] = useState('');
  const isSignedIn = Boolean(accountSession || session);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  async function handleSignOut() {
    setSignOutError('');
    if (accountSession) {
      try {
        const { error } = await supabase.auth.signOut({ scope: 'local' });
        if (error) throw error;
      } catch {
        setSignOutError('Could not sign out. Please try again.');
        return;
      }
    }
    logoutDemo();
    setMenuOpen(false);
    if (location.pathname === '/my-registrations') {
      navigate('/');
    }
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-mark">
            DATAVISTA
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            {isSignedIn ? (
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={handleSignOut}>
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary btn-sm">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-outline-dark btn-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          <nav className="mobile-drawer-nav" aria-label="Mobile primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `mobile-drawer-link${isActive ? ' is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-drawer-footer">
            {isSignedIn ? (
              <button type="button" className="btn btn-outline-dark" onClick={handleSignOut}>
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/signup" className="btn btn-outline-dark" onClick={() => setMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      <main id="main-content" className="main-content" tabIndex={-1}>
        {signOutError && <p className="container form-error" role="alert">{signOutError}</p>}
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">DATAVISTA</div>
              <p className="footer-copy">
                Frontend prototype prepared for senior review. Sample event information and placeholder artwork can be replaced as final assets arrive.
              </p>
            </div>

            <div>
              <h2 className="footer-heading">Explore</h2>
              <ul className="footer-list">
                <li>
                  <Link className="footer-link" to="/events">
                    Events
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" to="/editions">
                    Past Gallery
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" to="/my-registrations">
                    My Registrations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Prototype Access</h2>
              <ul className="footer-list">
                <li>
                  <Link className="footer-link" to="/login">
                    Login
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" to="/signup">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link className="footer-link" to="/organizer">
                    Demo Organizer View
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>DATAVISTA — Prototype build using sample data and local browser storage.</span>
            <span>Ready for Vercel SPA deployment.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
