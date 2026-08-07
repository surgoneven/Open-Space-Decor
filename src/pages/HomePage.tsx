import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import HeroWebGL from '../components/HeroWebGL';
import AnimatedFloorPlan from '../components/AnimatedFloorPlan';
import EyebrowLabel from '../components/EyebrowLabel';
import SectionHeading from '../components/SectionHeading';
import RevealOnScroll from '../components/RevealOnScroll';
import TiltCard from '../components/TiltCard';
import { observeOnce, animateCount, lerp } from '../utils/animations';
import { isLowEnd } from '../utils/device';
import { registerTick } from '../utils/globalLoop';

const PORTFOLIO_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop&auto=format', alt: 'Modern living room interior' },
  { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&auto=format', alt: 'Contemporary kitchen design' },
  { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop&auto=format', alt: 'Luxury bedroom interior' },
];

const SERVICES = [
  {
    icon: '', title: 'Residential Interiors',
    desc: 'Complete home interior design and build — from space planning to final finish.',
    tags: ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom'],
  },
  {
    icon: '', title: 'Commercial & Hospitality',
    desc: 'Office fit-outs, restaurants, and hospitality spaces built for impact.',
    tags: ['Office', 'Restaurant', 'Retail'],
  },
  {
    icon: '', title: 'Custom Finishes & Fixtures',
    desc: 'Bespoke cabinetry, wardrobes, and signature finishes crafted to spec.',
    tags: ['Cabinetry', 'Wardrobes', 'Joinery'],
  },
  {
    icon: '', title: 'Planning & Staging',
    desc: 'Site visits, space planning, mood boards, and project coordination.',
    tags: ['Site Visit', 'Space Plan', 'Staging'],
  },
];

const REVIEWS = [
  {
    quote: "Open Space Decor transformed our apartment completely. The team planned every detail before lifting a tool — and it showed.",
    name: "Nadia Islam", location: "Gulshan, Dhaka",
  },
  {
    quote: "No surprises, no delays. The fixed-price quote they gave us on day one is exactly what we paid. Incredible professionalism.",
    name: "Rahim Chowdhury", location: "Dhanmondi, Dhaka",
  },
  {
    quote: "আমাদের রান্নাঘর এখন স্বপ্নের মতো। সত্যিই একটি অসাধারণ টিম।",
    name: "Sumaiya Begum", location: "Uttara, Dhaka",
  },
];

function StatBar() {
  const stats = [
    { value: 5.0, decimals: 1, suffix: '★', label: 'Google Rating' },
    { value: 23, decimals: 0, suffix: '', label: 'Services Offered' },
    { value: 360, decimals: 0, suffix: '°', label: 'Planning to Execution' },
    { value: 1, decimals: 0, suffix: '', label: 'Team, Start to Finish' },
  ];
  return (
    <div style={{ background: 'linear-gradient(135deg, #1E3A35 0%, #16291F 60%, #0E1F1A 100%)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '3rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0' }}>
          {stats.map((s, i) => {
            const numRef = useRef<HTMLSpanElement>(null);
            useEffect(() => {
              const el = numRef.current;
              if (!el) return;
              observeOnce(el, () => animateCount(el, s.value, 1800, s.decimals), 0.5);
            }, []);
            return (
              <div key={i} className="stat-item" style={{
                padding: '1.5rem 2rem',
                borderLeft: i > 0 ? '1px solid rgba(248,245,238,0.1)' : 'none',
                textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--paper)', fontWeight: 500, lineHeight: 1 }}>
                  <span ref={numRef} className="stat-number">{s.decimals ? s.value.toFixed(s.decimals) : s.value}</span>
                  <span style={{ color: 'var(--brass)', marginLeft: 2 }}>{s.suffix}</span>
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'rgba(248,245,238,0.5)', marginTop: '0.5rem', textTransform: 'uppercase' }}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProcessStep({ num, title, desc, isLast }: { num: string; title: string; desc: string; isLast?: boolean }) {
  return (
    <RevealOnScroll style={{ position: 'relative', flex: 1, minWidth: 200 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '2rem', color: 'var(--brass)', fontWeight: 400, lineHeight: 1, marginBottom: '1rem' }}>
        {num}
      </div>
      <div style={{ fontFamily: 'var(--display)', fontSize: '1.125rem', marginBottom: '0.5rem', color: 'var(--ink)' }}>
        {title}
      </div>
      <div style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.7 }}>
        {desc}
      </div>
      {!isLast && <div className="process-connector" />}
    </RevealOnScroll>
  );
}

export default function HomePage() {
  const heroHeadlineRef = useRef<HTMLDivElement>(null);
  const heroLeftRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headline = heroHeadlineRef.current;
    if (!headline) return;
    const words = headline.querySelectorAll<HTMLSpanElement>('.hero-word');
    // Each word already carries its own CSS transition-delay (see the inline
    // `transitionDelay` on each span below), so the stagger is handled
    // entirely by the browser's CSS engine — no chained JS setTimeout calls.
    // A *double* requestAnimationFrame (not single) guarantees the browser
    // has actually painted the hidden starting state at least once before
    // we flip to "revealed" — with only one rAF, on a slow/busy first paint
    // the browser can miss rendering the "before" state and just jump
    // straight to the end, which looks like an instant pop instead of a
    // slide/fade.
    let raf2: number;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        words.forEach((w) => w.classList.add('revealed'));
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, []);

  // Subtle mouse parallax on the hero — text drifts one way, the floor plan
  // drifts the other, giving a sense of depth independent of the WebGL layer.
  // Uses the shared global tick loop so it stays in sync with every other
  // animated element on the page instead of running on its own frame cadence.
  useEffect(() => {
    if (isLowEnd()) return;
    const left = heroLeftRef.current;
    const right = heroRightRef.current;
    if (!left && !right) return;

    const current = { lx: 0, ly: 0, rx: 0, ry: 0 };
    const target = { lx: 0, ly: 0, rx: 0, ry: 0 };

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.lx = nx * 8;
      target.ly = ny * 6;
      target.rx = nx * -14;
      target.ry = ny * -10;
    };

    const cleanupTick = registerTick(() => {
      current.lx = lerp(current.lx, target.lx, 0.06);
      current.ly = lerp(current.ly, target.ly, 0.06);
      current.rx = lerp(current.rx, target.rx, 0.06);
      current.ry = lerp(current.ry, target.ry, 0.06);
      if (left) left.style.transform = `translate3d(${current.lx}px, ${current.ly}px, 0)`;
      if (right) right.style.transform = `translate3d(${current.rx}px, ${current.ry}px, 0)`;
    });

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cleanupTick();
    };
  }, []);

  return (
    <div style={{ paddingTop: 64 }}>
      {/* HERO */}
      <section
        className="blueprint-grid hero-grid"
        style={{
          position: 'relative', minHeight: 'calc(100vh - 64px)',
          alignItems: 'center',
          padding: 'clamp(3rem, 8vh, 6rem) clamp(1.5rem, 5vw, 4rem)',
          overflow: 'hidden', background: 'radial-gradient(ellipse 80% 60% at 68% 40%, rgba(169,118,61,0.07) 0%, transparent 70%), var(--plaster)',
        }}
      >
        <HeroWebGL />
        {/* Left col */}
        <div ref={heroLeftRef} style={{ position: 'relative', zIndex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(32,31,27,0.4)', marginBottom: '1.5rem' }}>
            DWG NO. OSD–2026 · SCALE 1:50 · DHAKA, BD
          </div>
          <div ref={heroHeadlineRef}>
            <h1 style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(2.25rem, 4vw + 1rem, 4.5rem)', lineHeight: 1.08, margin: '0 0 0.5rem', overflow: 'hidden', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
              {'We plan the space'.split(' ').map((word, i) => (
                <span key={i} className="word-reveal-mask" style={{ marginRight: '0.35em', whiteSpace: 'nowrap' }}>
                  <span className="hero-word word-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            <h1 style={{ fontFamily: 'var(--display)', fontWeight: 500, fontSize: 'clamp(2.25rem, 4vw + 1rem, 4.5rem)', lineHeight: 1.08, margin: '0 0 2rem', overflow: 'hidden', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
              {'before we decorate'.split(' ').map((word, i) => (
                <span key={i} className="word-reveal-mask" style={{ marginRight: '0.35em', whiteSpace: 'nowrap' }}>
                  <span className="hero-word word-reveal" style={{ transitionDelay: `${(i + 4) * 80 + 200}ms` }}>
                    {word}
                  </span>
                </span>
              ))}
              {' '}
              <span className="word-reveal-mask">
                <span className="hero-word word-reveal" style={{ fontStyle: 'italic', color: 'var(--brass-dark)', transitionDelay: '880ms' }}>
                  it.
                </span>
              </span>
            </h1>
          </div>
          <p style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: '1.0625rem', color: 'var(--brass-dark)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            আপনার স্বপ্নের বাসস্থান, সঠিক পরিকল্পনায়।
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <Link to="/contact" className="btn-solid" style={{
              display: 'inline-block', padding: '0.875rem 2rem', background: 'var(--brass)', color: '#fff',
              borderRadius: 3, fontWeight: 600, fontSize: '0.9375rem',
              textDecoration: 'none', letterSpacing: '0.02em',
            }}>
              Get a Free Site Visit
            </Link>
            <a
              href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 2rem', border: '1.5px solid var(--teal)',
                borderRadius: 3, color: 'var(--teal)', fontWeight: 600,
                fontSize: '0.9375rem', textDecoration: 'none', letterSpacing: '0.02em',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
          {/* Trust strip */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.8125rem', color: 'var(--ink-soft)', fontFamily: 'var(--mono)', letterSpacing: '0.04em' }}>
            <span>★★★★★ 5.0 on Google</span>
            <span style={{ color: 'var(--line-strong)' }}>·</span>
            <span>Studio in Agargaon, Dhaka</span>
            <span style={{ color: 'var(--line-strong)' }}>·</span>
            <span>Site visits citywide</span>
          </div>
        </div>
        {/* Right col — floor plan */}
        <div ref={heroRightRef} style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minWidth: 0 }}>
          <AnimatedFloorPlan />
        </div>
      </section>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 4rem;
        }
        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>

      {/* STAT BAR */}
      <StatBar />

      {/* SERVICES PREVIEW */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="What We Do" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <SectionHeading style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.75rem)',
              maxWidth: 'min(500px, 100%)',
              wordBreak: 'keep-all',
              overflowWrap: 'normal',
              hyphens: 'none',
            }}>
              Full-service design & build studio
            </SectionHeading>
            <Link to="/services" style={{ color: 'var(--brass)', fontSize: '0.875rem', fontFamily: 'var(--mono)', letterSpacing: '0.08em', textDecoration: 'none' }}>
              All services →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {SERVICES.map((s, i) => (
              <RevealOnScroll key={i} delay={i * 90}>
              <TiltCard maxTilt={5}>
              <div className="service-card" style={{
                background: 'var(--paper)', padding: '2rem', borderRadius: 3,
                border: '1px solid var(--line)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.125rem', margin: '0 0 0.75rem', color: 'var(--ink)' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
                  {s.desc}
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {s.tags.map((t) => (
                    <span key={t} style={{
                      fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.08em',
                      padding: '0.25rem 0.625rem', border: '1px solid var(--line-strong)',
                      borderRadius: 3, color: 'var(--ink-soft)', textTransform: 'uppercase',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
              </TiltCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider-brass" style={{ margin: 0, border: 'none' }} />

      {/* PROCESS */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--plaster)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="How It Works" />
          <SectionHeading style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)', marginBottom: '3rem', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
            Plan first, build second
          </SectionHeading>
          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[
              { num: '01', title: 'Free Site Visit', desc: 'We come to you — no charge, no commitment. We survey the space and understand your vision.' },
              { num: '02', title: 'Space Planning', desc: 'Our designers create a detailed plan: layout, materials, finishes, and a fixed-price quote.' },
              { num: '03', title: 'Build & Execute', desc: 'Our in-house team builds everything to spec. One point of contact throughout.' },
              { num: '04', title: 'Handover', desc: 'A final walkthrough, snag list cleared, and keys in your hand. On time, on budget.' },
            ].map((s, i, arr) => (
              <ProcessStep key={i} {...s} isLast={i === arr.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section style={{
        padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--teal)', position: 'relative', overflow: 'hidden',
      }}>
        {/* Blueprint hatch overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(248,245,238,0.03) 0px 1px, transparent 1px 8px)',
        }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <EyebrowLabel text="Selected Work" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <SectionHeading style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)', color: 'var(--paper)', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
              Recent projects
            </SectionHeading>
            <Link to="/work" style={{ color: 'var(--brass)', fontSize: '0.875rem', fontFamily: 'var(--mono)', letterSpacing: '0.08em', textDecoration: 'none' }}>
              See all work →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {PORTFOLIO_IMAGES.map((img, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
              <Link to="/work" className="portfolio-card" style={{
                display: 'block', position: 'relative', aspectRatio: '4/3',
                overflow: 'hidden', borderRadius: 3, textDecoration: 'none',
              }}>
                <img
                  src={img.url} alt={img.alt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(22,41,31,0.8) 0%, transparent 60%)',
                }} />
                {/* Corner crop marks */}
                <div style={{ position: 'absolute', top: 8, left: 8, width: 14, height: 14, borderTop: '1.5px solid var(--brass)', borderLeft: '1.5px solid var(--brass)' }} />
                <div style={{ position: 'absolute', bottom: 8, right: 8, width: 14, height: 14, borderBottom: '1.5px solid var(--brass)', borderRight: '1.5px solid var(--brass)' }} />
              </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--plaster)' }} className="blueprint-grid">
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Client Reviews" />
          <SectionHeading style={{ fontSize: 'clamp(1.5rem, 4vw, 2.75rem)', marginBottom: '3rem', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
            What our clients say
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {REVIEWS.map((r, i) => (
              <RevealOnScroll key={i} delay={i * 100}>
              <TiltCard maxTilt={4}>
              <div style={{
                background: 'var(--paper)', padding: '2rem', borderRadius: 3,
                border: '1px solid var(--line)', position: 'relative',
              }}>
                <div className="stamp" style={{
                  position: 'absolute', top: '1.5rem', right: '1.5rem',
                  border: '1.5px solid var(--brass)', color: 'var(--brass)',
                  padding: '0.25rem 0.5rem', fontSize: '0.6rem', fontFamily: 'var(--mono)',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                }}>
                  APPROVED
                </div>
                <div style={{ fontSize: '1.125rem', color: 'var(--brass)', marginBottom: '1rem' }}>★★★★★</div>
                <blockquote style={{
                  fontFamily: 'var(--display)', fontStyle: 'italic',
                  fontSize: '1rem', lineHeight: 1.75, color: 'var(--ink)',
                  margin: '0 0 1.5rem', borderLeft: '2px solid var(--brass)', paddingLeft: '1rem',
                }}>
                  "{r.quote}"
                </blockquote>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--ink)', marginBottom: '0.25rem' }}>{r.name}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--ink-soft)', letterSpacing: '0.08em' }}>{r.location}</div>
              </div>
              </TiltCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #1E3A35 0%, #16291F 100%)',
        padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px' }}>
          <div className="divider-brass" style={{ height: '1px' }} />
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <EyebrowLabel text="Start Your Project" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)', color: 'var(--paper)', marginBottom: '1rem', wordBreak: 'keep-all', overflowWrap: 'normal', hyphens: 'none' }}>
            Tell us about your space
          </SectionHeading>
          <p style={{ color: 'rgba(248,245,238,0.65)', fontSize: '1.0625rem', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Book a free site visit. We come to you, plan the space, and give you a fixed quote — no surprises.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-solid" style={{
              display: 'inline-block', padding: '0.875rem 2.5rem',
              background: 'var(--brass)', color: '#fff', borderRadius: 3,
              fontWeight: 600, fontSize: '0.9375rem', textDecoration: 'none',
            }}>
              Book a Free Visit
            </Link>
            <a
              href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 2.5rem', border: '1.5px solid rgba(248,245,238,0.3)',
                borderRadius: 3, color: 'var(--paper)', fontWeight: 600,
                fontSize: '0.9375rem', textDecoration: 'none',
              }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}