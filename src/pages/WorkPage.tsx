import { useState, useRef, useEffect, useCallback } from 'react';
import EyebrowLabel from '../components/EyebrowLabel';
import SectionHeading from '../components/SectionHeading';
import { lerp } from '../utils/animations';

const FILTERS = ['All', 'Residential', 'Commercial', 'Kitchen', 'Bedroom', 'Office', 'Hospitality'];

const PROJECTS = [
  { id: 1, title: 'Gulshan Residence', location: 'Gulshan, Dhaka', size: '2,400 sq ft', budget: '৳18 lakh', category: 'Residential', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop&auto=format', narrative: 'A complete home transformation — from raw concrete shell to a luminous family residence with custom joinery throughout.' },
  { id: 2, title: 'Dhanmondi Kitchen', location: 'Dhanmondi, Dhaka', size: '180 sq ft', budget: '৳4.5 lakh', category: 'Kitchen', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&auto=format', narrative: 'Modular cabinetry, engineered stone counters, and built-in appliances in a compact Dhanmondi kitchen.' },
  { id: 3, title: 'Banani Master Bedroom', location: 'Banani, Dhaka', size: '320 sq ft', budget: '৳6 lakh', category: 'Bedroom', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop&auto=format', narrative: 'A sanctuary-like master suite with floor-to-ceiling wardrobes, ambient lighting, and bespoke headboard.' },
  { id: 4, title: 'Uttara Tech Office', location: 'Uttara, Dhaka', size: '1,200 sq ft', budget: '৳9 lakh', category: 'Office', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format', narrative: 'An open-plan tech office with collaborative zones, phone booths, and a pantry lounge.' },
  { id: 5, title: 'Mirpur Restaurant', location: 'Mirpur, Dhaka', size: '900 sq ft', budget: '৳12 lakh', category: 'Hospitality', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop&auto=format', narrative: 'A cozy Bangladeshi-fusion restaurant with warm timber accents, brick-effect walls, and curated lighting.' },
  { id: 6, title: 'Bashundhara Apartment', location: 'Bashundhara, Dhaka', size: '1,800 sq ft', budget: '৳14 lakh', category: 'Residential', img: 'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800&h=600&fit=crop&auto=format', narrative: 'Three-bedroom apartment fit-out with a focus on storage, functionality, and restrained luxury.' },
];

const BEFORE_AFTER = [
  {
    label: 'Kitchen — Dhanmondi',
    before: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=900&h=600&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&h=600&fit=crop&auto=format',
  },
  {
    label: 'Living Room — Gulshan',
    before: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=600&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&h=600&fit=crop&auto=format',
  },
  {
    label: 'Bedroom — Banani',
    before: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=900&h=600&fit=crop&auto=format',
    after: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&h=600&fit=crop&auto=format',
  },
];

function BeforeAfterSlider({ before, after, label }: { before: string; after: string; label: string }) {
  const [sliderPos, setSliderPos] = useState(0.5);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pos = Math.max(0.02, Math.min(0.98, (clientX - rect.left) / rect.width));
    setSliderPos(pos);
  }, []);

  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 3, overflow: 'hidden' }}>
      <div style={{ padding: '1rem 1.5rem', background: 'var(--paper)', borderBottom: '1px solid var(--line)' }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--ink-soft)', textTransform: 'uppercase' }}>{label}</span>
      </div>
      <div
        ref={containerRef}
        className="ba-slider"
        style={{ position: 'relative', aspectRatio: '3/2', userSelect: 'none' }}
        onMouseDown={(e) => { dragging.current = true; updateSlider(e.clientX); }}
        onMouseMove={(e) => { if (dragging.current) updateSlider(e.clientX); }}
        onMouseUp={() => { dragging.current = false; }}
        onMouseLeave={() => { dragging.current = false; }}
        onTouchStart={(e) => { dragging.current = true; updateSlider(e.touches[0].clientX); }}
        onTouchMove={(e) => { if (dragging.current) updateSlider(e.touches[0].clientX); }}
        onTouchEnd={() => { dragging.current = false; }}
      >
        {/* After image (full) */}
        <img src={after} alt="After" loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        {/* Before image clipped */}
        <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - sliderPos) * 100}% 0 0)` }}>
          <img src={before} alt="Before" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        {/* Labels */}
        <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(32,31,27,0.7)', color: '#fff', padding: '0.25rem 0.625rem', fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.1em', borderRadius: 2 }}>BEFORE</div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: 'var(--brass)', color: '#fff', padding: '0.25rem 0.625rem', fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.1em', borderRadius: 2 }}>AFTER</div>
        {/* Drag handle */}
        <div style={{
          position: 'absolute', top: 0, bottom: 0,
          left: `${sliderPos * 100}%`, width: 2,
          background: 'var(--brass)', transform: 'translateX(-1px)',
          cursor: 'col-resize',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 36, height: 36, borderRadius: '50%',
            background: 'var(--brass)', border: '2px solid #fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: '0.75rem', userSelect: 'none',
          }}>
            ↔
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalScrollTrack({ projects }: { projects: typeof PROJECTS }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const currentX = useRef(0);
  const targetX = useRef(0);
  const rafRef = useRef<number>(0);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    function getMaxScroll() {
      return -(track!.scrollWidth - window.innerWidth + 64);
    }

    function handleScroll() {
      const rect = section!.getBoundingClientRect();
      const scrollRange = section!.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollRange));
      targetX.current = progress * getMaxScroll();
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    }

    function animLoop() {
      currentX.current = lerp(currentX.current, targetX.current, 0.08);
      if (track) track.style.transform = `translateX(${currentX.current}px)`;
      rafRef.current = requestAnimationFrame(animLoop);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(animLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [projects]);

  // Mobile: render vertical grid
  return (
    <>
      {/* Desktop horizontal scroll */}
      <div className="hidden md:block">
        <div ref={sectionRef} style={{ height: `${projects.length * 60}vh`, position: 'relative' }}>
          <div style={{ position: 'sticky', top: 64, overflow: 'hidden', height: 'calc(100vh - 64px)' }}>
            {/* Progress bar */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'rgba(32,31,27,0.1)', zIndex: 2 }}>
              <div ref={progressRef} className="scroll-progress-bar" style={{ height: '100%', transformOrigin: 'left', transform: 'scaleX(0)' }} />
            </div>
            <div ref={trackRef} className="portfolio-track" style={{ height: '100%', paddingLeft: '4rem', gap: '2rem', alignItems: 'center', paddingTop: '2rem', paddingBottom: '2rem' }}>
              {projects.map((p) => (
                <div key={p.id} style={{
                  minWidth: '80vw', maxWidth: 700, height: '100%',
                  display: 'flex', flexDirection: 'column', border: '1px solid var(--line)',
                  borderRadius: 3, overflow: 'hidden', background: 'var(--paper)', flexShrink: 0,
                }}>
                  <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                    <img src={p.img} alt={p.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(22,41,31,0.7) 0%, transparent 50%)' }} />
                  </div>
                  <div style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.5rem' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--ink-soft)', letterSpacing: '0.08em' }}>{p.location}</span>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--ink-soft)', letterSpacing: '0.08em' }}>{p.size}</span>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--brass)', letterSpacing: '0.08em' }}>{p.budget}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: '0 0 0.75rem' }}>{p.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.7, margin: 0 }}>{p.narrative}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile vertical grid */}
      <div className="md:hidden" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', padding: '0 1.5rem' }}>
        {projects.map((p) => (
          <div key={p.id} style={{ border: '1px solid var(--line)', borderRadius: 3, overflow: 'hidden', background: 'var(--paper)' }}>
            <img src={p.img} alt={p.title} loading="lazy" style={{ width: '100%', aspectRatio: '3/2', objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: '1.5rem' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', color: 'var(--brass)', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>{p.category}</div>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.25rem', margin: '0 0 0.5rem' }}>{p.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.7, margin: 0 }}>{p.narrative}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Header */}
      <section className="blueprint-grid" style={{
        padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--plaster)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Portfolio" />
          <SectionHeading style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: 700, marginBottom: '1.5rem' }}>
            Every space has a story
          </SectionHeading>
          <p style={{ fontSize: '1.0625rem', color: 'var(--ink-soft)', maxWidth: 560, lineHeight: 1.7 }}>
            From single rooms to complete builds across Dhaka — each project begins with a plan.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div style={{ padding: '0 clamp(1.5rem, 5vw, 4rem)', background: 'var(--plaster)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1.25rem', paddingTop: '0.5rem', WebkitOverflowScrolling: 'touch' }}>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: '0.5rem 1.25rem', borderRadius: 3, border: '1.5px solid',
              borderColor: activeFilter === f ? 'var(--brass)' : 'var(--line-strong)',
              background: activeFilter === f ? 'var(--brass)' : 'transparent',
              color: activeFilter === f ? '#fff' : 'var(--ink-soft)',
              fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.08em',
              textTransform: 'uppercase', cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal scroll case studies */}
      <section style={{ background: 'var(--plaster)', paddingTop: '2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(1.5rem, 5vw, 4rem)', marginBottom: '2rem' }}>
          <EyebrowLabel text="Case Studies" />
          <SectionHeading style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
            Project deep-dives
          </SectionHeading>
        </div>
        <HorizontalScrollTrack projects={filtered} />
      </section>

      {/* Before/After */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Transformations" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', marginBottom: '3rem' }}>
            Before & after
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {BEFORE_AFTER.map((item, i) => (
              <BeforeAfterSlider key={i} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {filtered.map((p) => (
              <div key={p.id} className="portfolio-card service-card" style={{
                position: 'relative', aspectRatio: '4/3', overflow: 'hidden',
                borderRadius: 3, background: 'var(--paper)',
                border: '1px solid var(--line)', cursor: 'pointer',
              }}>
                <img src={p.img} alt={p.title} loading="lazy" style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(22,41,31,0.85) 0%, rgba(22,41,31,0.3) 50%, transparent 100%)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  padding: '1.5rem',
                }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--brass)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    {p.category}
                  </span>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.125rem', color: '#fff', margin: 0 }}>{p.title}</h3>
                  <p style={{ fontSize: '0.8125rem', color: 'rgba(248,245,238,0.7)', margin: '0.25rem 0 0', fontFamily: 'var(--mono)' }}>{p.location}</p>
                </div>
                {/* WhatsApp link */}
                <a
                  href={`https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20a%20${encodeURIComponent(p.category)}%20project.`}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    position: 'absolute', top: 12, right: 12,
                    background: 'rgba(37,211,102,0.9)', color: '#fff',
                    padding: '0.375rem 0.75rem', borderRadius: 3,
                    fontSize: '0.7rem', fontFamily: 'var(--mono)', letterSpacing: '0.08em',
                    textDecoration: 'none', opacity: 0, transition: 'opacity 0.2s',
                  }}
                  className="wa-quote-link"
                >
                  Get Quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
