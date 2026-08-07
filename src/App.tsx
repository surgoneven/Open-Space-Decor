import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { initDeviceClasses, isLowEnd, isTouchDevice } from './utils/device';
import { initMouseTracking, registerTick, mouse } from './utils/globalLoop';
import { lerp } from './utils/animations';
import Nav from './components/Nav';
import Footer from './components/Footer';
import MobileCTABar from './components/MobileCTABar';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isLowEnd() || isTouchDevice()) return;

    const cleanup = registerTick(() => {
      if (!dotRef.current || !ringRef.current) return;
      ringPos.current.x = lerp(ringPos.current.x, mouse.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, mouse.y, 0.12);
      dotRef.current.style.transform = `translateZ(0) translate(${mouse.x}px, ${mouse.y}px)`;
      ringRef.current.style.transform = `translateZ(0) translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
    });

    const handleEnter = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!ringRef.current || !dotRef.current) return;
      if (t.closest('.portfolio-card')) {
        ringRef.current.style.width = '80px';
        ringRef.current.style.height = '80px';
        ringRef.current.style.marginLeft = '-40px';
        ringRef.current.style.marginTop = '-40px';
        ringRef.current.dataset.label = 'VIEW';
        dotRef.current.style.opacity = '0';
      } else if (t.closest('a,button')) {
        ringRef.current.style.width = '48px';
        ringRef.current.style.height = '48px';
        ringRef.current.style.marginLeft = '-24px';
        ringRef.current.style.marginTop = '-24px';
        ringRef.current.style.background = 'rgba(169,118,61,0.12)';
        dotRef.current.style.opacity = '0';
      } else {
        ringRef.current.style.width = '';
        ringRef.current.style.height = '';
        ringRef.current.style.marginLeft = '';
        ringRef.current.style.marginTop = '';
        ringRef.current.style.background = '';
        ringRef.current.dataset.label = '';
        dotRef.current.style.opacity = '1';
      }
    };

    document.addEventListener('mouseover', handleEnter, { passive: true });
    return () => {
      cleanup();
      document.removeEventListener('mouseover', handleEnter);
    };
  }, []);

  if (isTouchDevice()) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ top: 0, left: 0 }} />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ top: 0, left: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontFamily: 'var(--mono)', letterSpacing: '0.1em', color: 'var(--brass)' }}
      />
    </>
  );
}

function WAFloatingButton() {
  return (
    <a
      href="https://wa.me/8801675731628?text=Hi%20Open%20Space%20Decor%2C%20I%27d%20like%20a%20quote%20for%20an%20interior%20project."
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      style={{
        position: 'fixed', bottom: '26px', right: '26px', zIndex: 100,
        width: 54, height: 54, borderRadius: '50%', background: 'var(--wa-green)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
        color: '#fff',
      }}
      aria-label="Chat on WhatsApp"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

function AppInner() {
  const location = useLocation();
  const [curtainPhase, setCurtainPhase] = useState<'idle'|'enter'|'exit'>('idle');

  useEffect(() => {
    setCurtainPhase('enter');
    const t1 = setTimeout(() => setCurtainPhase('exit'), 400);
    const t2 = setTimeout(() => setCurtainPhase('idle'), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [location.pathname]);

  return (
    <>
      <PageTransition phase={curtainPhase} />
      <CustomCursor />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileCTABar />
      <div className="hidden md:block">
        <WAFloatingButton />
      </div>
    </>
  );
}

export default function App() {
  useEffect(() => {
    initDeviceClasses();
    initMouseTracking();
    // Inject structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "InteriorDesigner",
      "name": "Open Space Decor",
      "telephone": "+8801675731628",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "272/5, Amin Bhaban (2nd Floor), Colonel Road, Near Water Tank Circle, West Agargaon, Sher-e-Bangla Nagar",
        "addressLocality": "Dhaka",
        "postalCode": "1207",
        "addressCountry": "BD"
      },
      "url": "https://www.openspacedecor.com",
      "sameAs": ["https://www.facebook.com/openspacedecor2025/"],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "4"
      }
    });
    document.head.appendChild(script);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppInner />
    </BrowserRouter>
  );
}
