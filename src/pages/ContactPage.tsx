import { useState } from 'react';
import EyebrowLabel from '../components/EyebrowLabel';
import SectionHeading from '../components/SectionHeading';

const BD_PHONE_REGEX = /^(\+?880)?0?1[3-9]\d{8}$/;

const SERVICE_OPTIONS = [
  'Living room', 'Bedroom', 'Kitchen', 'Bathroom', 'Dining room',
  'Wardrobe / cabinetry', 'Office space', 'Restaurant / hospitality',
  'Full home interior', 'Something else',
];

const BUDGET_OPTIONS = [
  'Under ৳2 lakh', '৳2–5 lakh', '৳5–10 lakh', '৳10 lakh+', 'Not sure yet',
];

function FloatField({ label, id, type = 'text', required = false, value, onChange, error }: {
  label: string; id: string; type?: string; required?: boolean;
  value: string; onChange: (v: string) => void; error?: string;
}) {
  return (
    <div className={`float-label-group ${value ? 'has-value' : ''}`} style={{ marginBottom: '1.25rem' }}>
      <label htmlFor={id}>{label}{required && ' *'}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required}/>
      {error && <div style={{ color: '#E53E3E', fontSize: '0.75rem', marginTop: '0.375rem', fontFamily: 'var(--mono)' }}>{error}</div>}
    </div>
  );
}

function FloatSelect({ label, id, options, value, onChange }: {
  label: string; id: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <div className={`float-label-group ${value ? 'has-value' : ''}`} style={{ marginBottom: '1.25rem' }}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value=""/>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', budget: '', message: '', company_website: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const set = (key: string) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    else if (!BD_PHONE_REGEX.test(form.phone.replace(/[\s-]/g, ''))) errs.phone = 'Enter a valid Bangladeshi mobile number';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.company_website) return; // Honeypot
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setAttempts((a) => a + 1);
    if (attempts >= 10) return;
    setSubmitting(true);

    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, phone: form.phone, email: form.email,
          service: form.service, budget: form.budget, message: form.message,
        }),
      });
    } catch {}

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 800);
  };

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Header */}
      <section className="blueprint-grid" style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <EyebrowLabel text="Get in Touch" />
          <SectionHeading style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: 700, marginBottom: '1.5rem' }}>
            Let's plan your space
          </SectionHeading>
          <p style={{ fontSize: '1.0625rem', color: 'var(--ink-soft)', maxWidth: 560, lineHeight: 1.7 }}>
            Book a free site visit or drop a message — we reply within the same day.
          </p>
        </div>
      </section>

      {/* Two-column: form + contact info */}
      <section style={{ padding: '0 clamp(1.5rem, 5vw, 4rem) clamp(4rem, 8vw, 6rem)' }}>
        <div className="contact-grid" style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gap: '4rem', alignItems: 'start' }}>
          {/* Contact form */}
          <div style={{ minWidth: 0 }}>
            <h2 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: '0 0 2rem', color: 'var(--ink)' }}>Send us a message</h2>

            {success ? (
              <div style={{ padding: '3rem 2rem', textAlign: 'center', background: 'var(--paper)', borderRadius: 3, border: '1px solid var(--line)' }}>
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="var(--brass)" strokeWidth="2" style={{ marginBottom: '1.5rem' }}>
                  <circle cx="26" cy="26" r="24"/>
                  <polyline points="14,26 22,34 38,18" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: '0 0 0.75rem' }}>Message sent!</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.9375rem', lineHeight: 1.7 }}>
                  We'll be in touch within a few hours. You can also reach us on WhatsApp for an instant reply.
                </p>
                <a
                  href="https://wa.me/8801675731628"
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.75rem 2rem', background: 'var(--wa-green)', color: '#fff', borderRadius: 3, fontWeight: 600, textDecoration: 'none' }}
                >
                  Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ background: 'var(--paper)', padding: '2rem', borderRadius: 3, border: '1px solid var(--line)' }}>
                {/* Honeypot */}
                <input name="company_website" value={form.company_website} onChange={(e) => set('company_website')(e.target.value)} style={{ position: 'absolute', left: -9999 }} tabIndex={-1} autoComplete="off"/>

                <FloatField label="Full Name" id="name" required value={form.name} onChange={set('name')} error={errors.name}/>
                <FloatField label="Phone Number" id="phone" type="tel" required value={form.phone} onChange={set('phone')} error={errors.phone}/>
                <FloatField label="Email Address" id="email" type="email" value={form.email} onChange={set('email')}/>
                <FloatSelect label="Service of Interest" id="service" options={SERVICE_OPTIONS} value={form.service} onChange={set('service')}/>
                <FloatSelect label="Estimated Budget" id="budget" options={BUDGET_OPTIONS} value={form.budget} onChange={set('budget')}/>

                <div className={`float-label-group ${form.message ? 'has-value' : ''}`} style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="message">Tell us about your project</label>
                  <textarea id="message" rows={4} value={form.message} onChange={(e) => set('message')(e.target.value)} style={{ resize: 'vertical' }}/>
                </div>

                <button type="submit" disabled={submitting} className="btn-solid" style={{
                  width: '100%', padding: '1rem', background: 'var(--brass)', color: '#fff',
                  border: 'none', borderRadius: 3, fontWeight: 600, fontSize: '1rem',
                  cursor: submitting ? 'wait' : 'pointer', letterSpacing: '0.04em',
                }}>
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', minWidth: 0 }}>
            <div>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', margin: '0 0 2rem', color: 'var(--ink)' }}>Contact info</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  {
                    icon: '📍',
                    label: 'Address',
                    content: '272/5, Amin Bhaban (2nd Floor), Colonel Road, near Water Tank Circle, West Agargaon, Sher-e-Bangla Nagar, Dhaka 1207',
                    href: 'https://www.google.com/maps/search/Amin+Bhaban+Colonel+Road+West+Agargaon+Dhaka',
                  },
                  { icon: '📞', label: 'Phone', content: '+880 1675-731628', href: 'tel:+8801675731628' },
                  { icon: '🕐', label: 'Hours', content: 'Daily 10:00 AM – 8:00 PM', href: null },
                ].map((item) => (
                  <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.25rem', flexShrink: 0, marginTop: '0.1em' }}>{item.icon}</span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brass-dark)', marginBottom: '0.25rem' }}>{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          style={{ fontSize: '0.9375rem', color: 'var(--ink)', textDecoration: 'none', lineHeight: 1.6 }}>
                          {item.content}
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.9375rem', color: 'var(--ink)', lineHeight: 1.6 }}>{item.content}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed */}
            <div style={{ borderRadius: 3, overflow: 'hidden', border: '1px solid var(--line)' }}>
              <iframe
                title="Open Space Decor location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0!2d90.3742!3d23.7806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAmin%20Bhaban%2C%20Colonel%20Road%2C%20West%20Agargaon%2C%20Dhaka%201207!5e0!3m2!1sen!2sbd!4v1234567890"
                width="100%" height="280" style={{ display: 'block', border: 0 }}
                loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* WhatsApp CTA */}
            <div style={{ padding: '2rem', background: 'linear-gradient(135deg, #1E3A35 0%, #16291F 100%)', borderRadius: 3, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <p style={{ color: 'rgba(248,245,238,0.75)', fontSize: '0.9375rem', margin: '0 0 1.5rem', lineHeight: 1.7 }}>
                Prefer to chat? Message us directly on WhatsApp — we're online daily.
              </p>
              <a
                href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
                target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                  padding: '1rem 2rem', background: 'var(--wa-green)', color: '#fff',
                  borderRadius: 3, fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}