import EyebrowLabel from '../components/EyebrowLabel';
import SectionHeading from '../components/SectionHeading';

const AREAS = ['Mirpur', 'Gulshan', 'Dhanmondi', 'Banani', 'Uttara', 'Bashundhara', 'Mohammadpur', 'Agargaon', 'Mirpur', 'Gulshan', 'Dhanmondi', 'Banani', 'Uttara', 'Bashundhara', 'Mohammadpur', 'Agargaon'];

const VALUES = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="var(--brass)" strokeWidth="1.5">
        <rect x="4" y="8" width="28" height="20" rx="1"/>
        <line x1="4" y1="14" x2="32" y2="14"/>
        <line x1="12" y1="8" x2="12" y2="28"/>
      </svg>
    ),
    title: 'Plan first, build second',
    desc: "We never lift a tool before the plan is agreed. Every decision is made on paper first — so the build is predictable, efficient, and stress-free for you.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="var(--brass)" strokeWidth="1.5">
        <circle cx="18" cy="12" r="6"/>
        <path d="M6 30c0-6.627 5.373-12 12-12s12 5.373 12 12"/>
      </svg>
    ),
    title: 'One team, start to finish',
    desc: "You deal with one person. Our in-house team handles everything — design, build, finishing. No subcontractor confusion, no communication gaps.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="var(--brass)" strokeWidth="1.5">
        <path d="M18 4L22 14H32L24 20L27 30L18 24L9 30L12 20L4 14H14Z"/>
      </svg>
    ),
    title: 'No surprises on cost',
    desc: "The price we quote is the price you pay. We absorb material fluctuations, not you. Our fixed-price model is a promise, not a starting point.",
  },
];

const GUARANTEES = [
  { icon: '🏠', label: 'Free Site Visit', desc: 'We come to you at zero cost — no strings, no pressure.' },
  { icon: '📋', label: 'Fixed-Price Quotes', desc: 'What we quote is what you pay. Period.' },
  { icon: '📞', label: 'One Point of Contact', desc: 'One number. One name. Always reachable.' },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 64 }}>
      {/* Video backdrop hero */}
      <section style={{ position: 'relative', minHeight: '70vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--teal)' }}>
        <video
          autoPlay muted playsInline loop
          poster="\media\09d495df9974401590856a16e22fb2a6.jpg"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', transform: 'translateZ(0)', opacity: 0.5,
          }}
          aria-hidden="true"
        >
          <source src="\media\927e6754-d575-4526-a0cb-3a0cef13978b.webm" type="video/webm"/>
        </video>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(30,58,53,0.72)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1280, margin: '0 auto', padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '1.5rem' }}>
            Our Story
          </div>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--paper)', lineHeight: 1.1, margin: '0 0 1.5rem', maxWidth: 700 }}>
            Founded on the belief that planning is the real design work.
          </h1>
          <p style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: '1.125rem', color: 'rgba(248,245,238,0.75)', maxWidth: 560, lineHeight: 1.7 }}>
            "I saw too many beautiful interiors built on broken promises. We built Open Space Decor to change that."
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--paper)' }}>Ashraf Hossain</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--brass)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Founder, Open Space Decor</div>
          </div>
        </div>
      </section>

      {/* Founder story */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="founder-grid" style={{ display: 'grid', gap: '5rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', minWidth: 0 }}>
              <img
                src="\media\09d495df9974401590856a16e22fb2a6.jpg"
                alt="Open Space Decor — completed interior"
                loading="lazy"
                style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 3, display: 'block' }}
              />
              {/* Crop marks */}
              <div style={{ position: 'absolute', top: -8, left: -8, width: 20, height: 20, borderTop: '1.5px solid var(--brass)', borderLeft: '1.5px solid var(--brass)' }} />
              <div style={{ position: 'absolute', bottom: -8, right: -8, width: 20, height: 20, borderBottom: '1.5px solid var(--brass)', borderRight: '1.5px solid var(--brass)' }} />
            </div>
            <div style={{ minWidth: 0 }}>
              <EyebrowLabel text="The Founder" />
              <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1.5rem' }}>
                Built on planning, not promises
              </SectionHeading>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  "Open Space Decor was founded in Agargaon, Dhaka, with a simple conviction: the best interior projects are built on paper first.",
                  "After years in the construction industry, our founder Ashraf Hossain saw the same pattern repeat — beautiful ideas, poor planning, cost overruns, and disappointed clients. He set out to build a studio that reversed that order.",
                  "Today, every project at Open Space Decor begins with a full space plan, fixed-price quote, and one dedicated team — from the first site visit to the final walkthrough.",
                  "We work across Dhaka. We serve families, businesses, and developers. And we stand behind every room we touch.",
                ].map((p, i) => (
                  <p key={i} style={{ fontSize: '0.9375rem', color: 'var(--ink-soft)', lineHeight: 1.8, margin: 0 }}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .founder-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 860px) {
          .founder-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem !important;
          }
        }
      `}</style>

      {/* Studio values */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Our Values" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', marginBottom: '3rem' }}>
            How we work
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {VALUES.map((v) => (
              <div key={v.title} className="service-card" style={{
                padding: '2rem', background: 'var(--plaster)', borderRadius: 3, border: '1px solid var(--line)',
              }}>
                <div style={{ marginBottom: '1.5rem' }}>{v.icon}</div>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.125rem', margin: '0 0 0.75rem', color: 'var(--ink)' }}>{v.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.75, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee block */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'linear-gradient(135deg, #1E3A35 0%, #16291F 100%)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Our Guarantee" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: 'var(--paper)', marginBottom: '3rem' }}>
            Our promise to you
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {GUARANTEES.map((g) => (
              <div key={g.label} style={{
                padding: '2rem', border: '1px solid rgba(248,245,238,0.12)',
                borderRadius: 3, textAlign: 'center',
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{g.icon}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass)', marginBottom: '0.75rem' }}>{g.label}</div>
                <p style={{ fontSize: '0.9rem', color: 'rgba(248,245,238,0.7)', lineHeight: 1.7, margin: 0 }}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof ticker */}
      <section style={{ padding: '2rem 0', background: 'var(--plaster)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', overflow: 'hidden' }}>
        <div className="ticker-track" style={{ gap: '3rem', alignItems: 'center' }}>
          {[...AREAS, ...AREAS].map((area, i) => (
            <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: '0.8125rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-soft)', whiteSpace: 'nowrap', flexShrink: 0 }}>
              Serving {area} ·
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}