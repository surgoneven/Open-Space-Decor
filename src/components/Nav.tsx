import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        transition: 'background 0.4s ease, color 0.4s ease',
        background: scrolled ? 'rgba(30,58,53,0.95)' : 'rgba(236,230,218,0.92)',
        backdropFilter: scrolled ? 'blur(12px) saturate(140%)' : 'blur(6px)',
        borderBottom: scrolled ? 'none' : '1px solid var(--line)',
      }}
    >
      {/* Floating top border on scroll */}
      {scrolled && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--brass) 40%, var(--brass) 60%, transparent)',
        }} />
      )}
      <nav style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '0 1.25rem',
        height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <Link to="/" style={{
          fontFamily: 'var(--display)', fontWeight: 600, fontSize: 'clamp(0.95rem, 3vw, 1.125rem)',
          color: scrolled ? 'var(--paper)' : 'var(--ink)',
          textDecoration: 'none', letterSpacing: '-0.01em',
          whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          Open Space Decor
        </Link>

        {/* Desktop links */}
        <ul style={{ gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }}
          className="nav-desktop-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                to={href}
                className="nav-link"
                style={{
                  fontFamily: 'var(--body)', fontSize: '0.875rem', fontWeight: 500,
                  color: scrolled ? 'var(--paper)' : 'var(--ink)',
                  textDecoration: 'none', letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
              style={{
                display: 'inline-block', padding: '0.5rem 1.25rem',
                background: 'var(--brass)', color: '#fff',
                borderRadius: 3, fontSize: '0.8125rem', fontWeight: 600,
                textDecoration: 'none', letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              Get a Quote
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: scrolled ? 'var(--paper)' : 'var(--ink)',
            padding: '0.5rem', flexShrink: 0,
          }}
          aria-label="Toggle menu"
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <>
                <line x1="1" y1="1" x2="21" y2="15"/>
                <line x1="21" y1="1" x2="1" y2="15"/>
              </>
            ) : (
              <>
                <line x1="1" y1="2" x2="21" y2="2"/>
                <line x1="1" y1="8" x2="21" y2="8"/>
                <line x1="1" y1="14" x2="21" y2="14"/>
              </>
            )}
          </svg>
        </button>
      </nav>

      <style>{`
        .nav-desktop-links { display: flex; }
        .nav-hamburger { display: none; }
        @media (max-width: 860px) {
          .nav-desktop-links { display: none; }
          .nav-hamburger { display: block; }
        }
      `}</style>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--teal)', padding: '1.5rem 2rem 2rem',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          {LINKS.map(({ href, label }, i) => (
            <Link
              key={href}
              to={href}
              style={{
                display: 'block', color: 'var(--paper)',
                padding: '0.75rem 0', fontSize: '1.125rem',
                fontFamily: 'var(--display)', textDecoration: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                transform: 'translateX(-20px)',
                animation: `slideIn 0.3s ease ${i * 60}ms forwards`,
                opacity: 0,
              }}
            >
              {label}
            </Link>
          ))}
          <style>{`
            @keyframes slideIn {
              to { transform: translateX(0); opacity: 1; }
            }
          `}</style>
        </div>
      )}
    </header>
  );
}