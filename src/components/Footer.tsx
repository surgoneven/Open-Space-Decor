import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--footer-dark)', color: 'var(--paper)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '4rem 2rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--paper)' }}>
              Open Space Decor
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'rgba(248,245,238,0.6)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              We plan the space before we decorate it.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://www.facebook.com/openspacedecor2025/" target="_blank" rel="noopener noreferrer"
                style={{ color: 'rgba(248,245,238,0.5)', transition: 'color 0.2s' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '1rem' }}>
              Studio
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'rgba(248,245,238,0.6)', lineHeight: 1.8 }}>
              272/5, Amin Bhaban (2nd Floor)<br/>
              Colonel Road, near Water Tank Circle<br/>
              West Agargaon, Sher-e-Bangla Nagar<br/>
              Dhaka 1207, Bangladesh
            </p>
            <p style={{ marginTop: '1rem', fontSize: '0.8125rem', color: 'rgba(248,245,238,0.5)' }}>
              Daily 10:00 AM – 8:00 PM
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '1rem' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="tel:+8801675731628" style={{ color: 'rgba(248,245,238,0.7)', fontSize: '0.875rem', textDecoration: 'none' }}>
                +880 1675-731628
              </a>
              <a
                href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
                target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--wa-green)', fontSize: '0.875rem', textDecoration: 'none' }}
              >
                WhatsApp Us
              </a>
              <a href="https://www.google.com/maps/search/Amin+Bhaban+Colonel+Road+West+Agargaon+Dhaka" target="_blank" rel="noopener noreferrer"
                style={{ color: 'rgba(248,245,238,0.5)', fontSize: '0.8125rem', textDecoration: 'none' }}>
                ★★★★★ 5.0 on Google
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '1rem' }}>
              Explore
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[['/', 'Home'], ['/work', 'Our Work'], ['/services', 'Services'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([href, label]) => (
                <Link key={href} to={href} style={{ color: 'rgba(248,245,238,0.6)', fontSize: '0.875rem', textDecoration: 'none' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'rgba(248,245,238,0.08)', marginBottom: '1.5rem' }} />

        {/* Title block strip */}
        <div style={{
          fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'rgba(248,245,238,0.3)',
          display: 'flex', flexWrap: 'wrap', gap: '0.5rem 2rem',
        }}>
          <span>PROJECT: OPEN SPACE DECOR — WEBSITE</span>
          <span>·</span>
          <span>LOCATION: DHAKA, BD</span>
          <span>·</span>
          <span>SCALE: NTS</span>
          <span>·</span>
          <span>© 2026 OPEN SPACE DECOR</span>
          <span>·</span>
          <span>DWG NO. OSD–2026</span>
        </div>
      </div>
    </footer>
  );
}
