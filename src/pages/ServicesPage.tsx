import { useState } from 'react';
import EyebrowLabel from '../components/EyebrowLabel';
import SectionHeading from '../components/SectionHeading';

const SERVICE_GROUPS = [
  {
    group: 'Residential',
    items: [
      { name: 'Living Room Design & Build', desc: 'Complete living space design, furniture sourcing, and installation.' },
      { name: 'Bedroom Interior', desc: 'Wardrobes, bed frames, lighting, and ambiance — fully customised.' },
      { name: 'Kitchen Fit-out', desc: 'Modular or custom cabinetry, appliances, countertops, and tiling.' },
      { name: 'Bathroom Renovation', desc: 'Full bathroom renovation including sanitary ware and waterproofing.' },
      { name: 'Dining Room', desc: 'Dining table, storage, lighting, and wall treatments.' },
      { name: 'Wardrobe & Cabinetry', desc: 'Bespoke built-in wardrobes and storage solutions in any room.' },
    ],
  },
  {
    group: 'Commercial',
    items: [
      { name: 'Office Space Design', desc: 'Workstations, meeting rooms, breakout zones, and reception design.' },
      { name: 'Restaurant & Café', desc: 'Hospitality interiors — branding-led design with guest experience at the core.' },
      { name: 'Retail Fit-out', desc: 'Shop interiors optimised for display, flow, and brand expression.' },
      { name: 'Full Home Interior', desc: 'End-to-end complete home interior for new builds or full renovations.' },
    ],
  },
  {
    group: 'Finishes & Fixtures',
    items: [
      { name: 'Wall Treatments', desc: 'Wallpaper, textured paint, wood cladding, and decorative plaster.' },
      { name: 'Flooring', desc: 'Tile, engineered wood, vinyl, and polished concrete installation.' },
      { name: 'Lighting Design', desc: 'Layered lighting — ambient, task, accent — with smart options.' },
      { name: 'False Ceiling', desc: 'Gypsum board false ceilings with integrated lighting and coves.' },
    ],
  },
  {
    group: 'Planning & Staging',
    items: [
      { name: 'Free Site Visit', desc: 'We visit, measure, photograph, and consult — at zero cost.' },
      { name: 'Space Planning', desc: 'Detailed 2D floor plan and layout optimisation.' },
      { name: 'Mood Board & Material Selection', desc: 'Visual presentation of finishes, colours, and materials before work begins.' },
      { name: 'Project Management', desc: 'Single point of contact to coordinate all trades and timelines.' },
      { name: 'Staging & Styling', desc: 'Furnishing and styling for property sale or photography.' },
    ],
  },
];

const PRICING = [
  {
    tier: 'Starter',
    label: 'Single Room',
    price: 'From ৳2 lakh',
    items: ['1 room — any type', 'Site visit + space plan', 'Fixed-price quote', 'Material selection', 'Full installation', '1 point of contact'],
    cta: 'Book a Site Visit',
    highlight: false,
  },
  {
    tier: 'Standard',
    label: 'Multi-Room',
    price: '৳5 – 15 lakh',
    items: ['2–4 rooms', 'Detailed 2D floor plan', 'Mood board + 3D visuals', 'All materials sourced', 'Full build + finishing', 'Weekly progress updates'],
    cta: 'Get a Quote',
    highlight: true,
  },
  {
    tier: 'Full Build',
    label: 'Complete Interior',
    price: '৳15 lakh+',
    items: ['Whole-home transformation', 'Full architectural planning', 'Bespoke furniture & joinery', 'Smart home integration', 'End-to-end project management', 'Post-handover support'],
    cta: 'Contact Us',
    highlight: false,
  },
];

const FAQ = [
  { q: 'How long does a typical project take?', a: 'A single room takes 3–5 weeks. A full apartment typically takes 8–14 weeks depending on scope. We provide a detailed timeline in your fixed-price quote.' },
  { q: 'Do I need to vacate my home?', a: 'For full-home builds, yes — typically for 4–10 weeks. For single-room projects, we work room by room to minimise disruption.' },
  { q: 'Can you work within a tight budget?', a: 'Yes. We plan the space first so every taka goes to the right place. We offer value-engineering options that never compromise on quality or finish.' },
  { q: 'Do you handle permits and approvals?', a: 'For structural changes, we guide you through the RAJUK process. For interior work within a building, no permits are typically required.' },
  { q: "What's included in the fixed-price quote?", a: 'All labour, materials, hardware, delivery, and project management are included. There are no hidden extras unless you change the scope after sign-off.' },
  { q: 'What is the payment schedule?', a: 'Typically: 30% at contract, 40% at mid-build, 30% on handover. We\'re flexible for verified clients.' },
  { q: 'Which areas of Dhaka do you serve?', a: 'We serve all major areas: Gulshan, Banani, Dhanmondi, Mirpur, Uttara, Bashundhara, Mohammadpur, Agargaon, and more. Site visits are free citywide.' },
  { q: 'How does the free site visit work?', a: 'Contact us via WhatsApp or the form. We book a convenient time, come to your space, measure up, discuss your vision, and follow up with a no-obligation quote.' },
  { q: 'Can you source materials I choose myself?', a: 'Yes. You can provide specifications or links, and we will source the exact material — or suggest equivalent alternatives at better value.' },
  { q: 'What guarantee do you offer?', a: 'All our work carries a 1-year workmanship guarantee. Any defects that arise due to our installation are rectified at no cost.' },
];

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: '1px solid var(--line)' }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', textAlign: 'left', padding: '1.5rem 0',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
        }}
      >
        <span style={{ fontFamily: 'var(--display)', fontSize: '1.0625rem', color: 'var(--ink)', flex: 1 }}>{q}</span>
        <svg
          width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--brass)" strokeWidth="1.5"
          style={{ flexShrink: 0, transition: 'transform 0.3s ease', transform: open ? 'rotate(180deg)' : 'none' }}
        >
          <polyline points="3,6 9,12 15,6"/>
        </svg>
      </button>
      <div className={`faq-content ${open ? 'open' : ''}`}>
        <p style={{ fontSize: '0.9375rem', color: 'var(--ink-soft)', lineHeight: 1.75, padding: '0 0 1.5rem' }}>
          {a}
        </p>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Header */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Services" />
          <SectionHeading style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: 700, marginBottom: '1.5rem' }}>
            23 services, one team
          </SectionHeading>
          <p style={{ fontSize: '1.0625rem', color: 'var(--ink-soft)', maxWidth: 560, lineHeight: 1.7 }}>
            From a single wardrobe to a complete home build — we plan, manage, and deliver every aspect of your interior.
          </p>
        </div>
      </section>

      {/* Full service list */}
      <section style={{ padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '4rem' }}>
            {SERVICE_GROUPS.map((grp) => (
              <div key={grp.group}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                  <h2 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: 0, color: 'var(--ink)' }}>{grp.group}</h2>
                  <div style={{ flex: 1, height: '1px', background: 'var(--line)' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                  {grp.items.map((item) => (
                    <div key={item.name} className="service-card" style={{
                      padding: '1.5rem', background: 'var(--plaster)', borderRadius: 3,
                      border: '1px solid var(--line)',
                    }}>
                      <h3 style={{ fontFamily: 'var(--display)', fontSize: '1rem', margin: '0 0 0.625rem', color: 'var(--ink)' }}>{item.name}</h3>
                      <p style={{ fontSize: '0.875rem', color: 'var(--ink-soft)', lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <EyebrowLabel text="Investment" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', marginBottom: '3rem' }}>
            Transparent pricing
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'stretch' }}>
            {PRICING.map((p) => (
              <div key={p.tier} style={{
                padding: '2rem', borderRadius: 3,
                border: p.highlight ? '2px solid var(--brass)' : '1px solid var(--line)',
                background: p.highlight ? 'var(--teal)' : 'var(--paper)',
                color: p.highlight ? 'var(--paper)' : 'var(--ink)',
                position: 'relative', display: 'flex', flexDirection: 'column',
              }}>
                {p.highlight && (
                  <div style={{
                    position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--brass)', color: '#fff', padding: '0.25rem 1rem',
                    fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.1em',
                    textTransform: 'uppercase', borderRadius: 2,
                  }}>
                    Most Popular
                  </div>
                )}
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem', color: p.highlight ? 'var(--brass)' : 'var(--brass-dark)' }}>
                  {p.label}
                </div>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: '0 0 0.5rem' }}>{p.tier}</h3>
                <div style={{ fontFamily: 'var(--display)', fontSize: '1.875rem', color: 'var(--brass)', marginBottom: '2rem' }}>{p.price}</div>
                <ul style={{ listStyle: 'none', margin: '0 0 2rem', padding: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {p.items.map((item) => (
                    <li key={item} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.875rem', color: p.highlight ? 'rgba(248,245,238,0.8)' : 'var(--ink-soft)', lineHeight: 1.5 }}>
                      <span style={{ color: 'var(--brass)', flexShrink: 0, marginTop: '0.1em' }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="/contact" className="btn-solid" style={{
                  display: 'block', textAlign: 'center', padding: '0.875rem',
                  background: p.highlight ? 'var(--brass)' : 'transparent',
                  border: `1.5px solid ${p.highlight ? 'var(--brass)' : 'var(--line-strong)'}`,
                  color: p.highlight ? '#fff' : 'var(--ink)', borderRadius: 3,
                  fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none',
                  letterSpacing: '0.04em',
                }}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', background: 'var(--paper)' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <EyebrowLabel text="FAQ" />
          <SectionHeading style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', marginBottom: '3rem' }}>
            Common questions
          </SectionHeading>
          <div>
            {FAQ.map((item, i) => (
              <FAQItem
                key={i}
                q={item.q}
                a={item.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
