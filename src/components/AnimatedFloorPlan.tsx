import { useEffect, useRef } from 'react';
import { observeOnce } from '../utils/animations';
import { registerTick } from '../utils/globalLoop';

export default function AnimatedFloorPlan() {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement | SVGLineElement | SVGRectElement>('[data-room]');
    const dims = svg.querySelectorAll<SVGElement>('[data-dim]');
    const labels = svg.querySelectorAll<SVGElement>('[data-label]');

    // Set initial stroke-dashoffset
    paths.forEach((p) => {
      const len = (p as SVGGeometryElement).getTotalLength?.() ?? 200;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.transition = 'stroke-dashoffset 2.2s ease';
    });
    dims.forEach((d) => { d.style.opacity = '0'; d.style.transition = 'opacity 0.5s ease 1.6s'; });
    labels.forEach((l) => { l.style.opacity = '0'; l.style.transition = 'opacity 0.5s ease 2.0s'; });

    const reveal = () => {
      if (revealed.current) return;
      revealed.current = true;
      paths.forEach((p, i) => {
        p.style.transitionDelay = `${i * 0.12}s`;
        p.style.strokeDashoffset = '0';
      });
      setTimeout(() => dims.forEach((d) => { d.style.opacity = '1'; }), 1600);
      setTimeout(() => labels.forEach((l) => { l.style.opacity = '1'; }), 2000);
    };

    observeOnce(svg, reveal, 0.1);

    // Per-room hover highlight — subtle brass glow while the pointer is over a shape
    const cleanupFns: Array<() => void> = [];
    paths.forEach((p) => {
      const originalFill = p.getAttribute('fill') || 'none';
      const originalStroke = p.getAttribute('stroke') || 'var(--ink)';
      p.style.transition += ', fill 0.25s ease, stroke 0.25s ease';
      const onEnter = () => {
        p.setAttribute('stroke', 'var(--brass)');
        p.style.fill = 'rgba(169,118,61,0.14)';
      };
      const onLeave = () => {
        p.setAttribute('stroke', originalStroke);
        p.style.fill = originalFill;
      };
      p.addEventListener('mouseenter', onEnter);
      p.addEventListener('mouseleave', onLeave);
      cleanupFns.push(() => {
        p.removeEventListener('mouseenter', onEnter);
        p.removeEventListener('mouseleave', onLeave);
      });
    });

    // Mouse-driven 3D tilt on the whole floor plan — uses the shared global
    // tick loop so it stays in sync with the rest of the page's animations.
    const wrap = wrapRef.current;
    if (wrap) {
      const current = { rx: 0, ry: 0 };
      const target = { rx: 0, ry: 0 };
      const cleanupTilt = registerTick(() => {
        current.rx += (target.rx - current.rx) * 0.08;
        current.ry += (target.ry - current.ry) * 0.08;
        svg.style.transform = `perspective(1000px) rotateX(${current.rx}deg) rotateY(${current.ry}deg)`;
      });
      const onMove = (e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        target.ry = px * 9;
        target.rx = -py * 9;
      };
      const onLeave = () => {
        target.rx = 0;
        target.ry = 0;
      };
      wrap.addEventListener('mousemove', onMove);
      wrap.addEventListener('mouseleave', onLeave);
      cleanupFns.push(() => {
        wrap.removeEventListener('mousemove', onMove);
        wrap.removeEventListener('mouseleave', onLeave);
        cleanupTilt();
      });
    }

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  return (
    <div ref={wrapRef} style={{ width: '100%', maxWidth: 480, margin: '0 auto' }}>
    <svg
      ref={svgRef}
      viewBox="0 0 400 480"
      fill="none"
      aria-label="Architectural floor plan"
      style={{ width: '100%', maxWidth: 480, height: 'auto', transition: 'transform 0.1s ease-out' }}
    >
      {/* Blueprint annotation */}
      <text x="10" y="18" fontFamily="var(--mono)" fontSize="8" fill="rgba(32,31,27,0.35)" letterSpacing="1">
        DWG NO. OSD–2026 · SCALE 1:50 · DHAKA, BD
      </text>

      {/* Outer boundary */}
      <rect data-room x="30" y="30" width="340" height="420" stroke="var(--ink)" strokeWidth="2" fill="none"/>

      {/* Living room */}
      <rect data-room x="30" y="30" width="200" height="200" stroke="var(--ink)" strokeWidth="1.5" fill="rgba(169,118,61,0.04)"/>

      {/* Kitchen */}
      <rect data-room x="230" y="30" width="140" height="130" stroke="var(--ink)" strokeWidth="1.5" fill="rgba(30,58,53,0.04)"/>

      {/* Bed 01 */}
      <rect data-room x="30" y="230" width="180" height="150" stroke="var(--ink)" strokeWidth="1.5" fill="rgba(169,118,61,0.04)"/>

      {/* Bed 02 */}
      <rect data-room x="210" y="230" width="160" height="110" stroke="var(--ink)" strokeWidth="1.5" fill="rgba(30,58,53,0.04)"/>

      {/* Bath */}
      <rect data-room x="230" y="160" width="140" height="70" stroke="var(--ink)" strokeWidth="1.5" fill="rgba(32,31,27,0.03)"/>

      {/* Bath fixtures (simplified) */}
      <rect data-room x="240" y="168" width="40" height="28" rx="3" stroke="var(--ink-soft)" strokeWidth="1" fill="rgba(32,31,27,0.04)"/>
      <circle data-room cx="310" cy="182" r="14" stroke="var(--ink-soft)" strokeWidth="1" fill="rgba(32,31,27,0.04)"/>

      {/* Living room furniture (simplified) */}
      <rect data-room x="50" y="130" width="80" height="40" rx="2" stroke="var(--ink-soft)" strokeWidth="1" fill="rgba(169,118,61,0.06)"/>
      <rect data-room x="145" y="130" width="50" height="40" rx="2" stroke="var(--ink-soft)" strokeWidth="1" fill="rgba(169,118,61,0.06)"/>

      {/* Dimension lines - brass */}
      <g data-dim>
        <line x1="30" y1="22" x2="370" y2="22" stroke="var(--brass)" strokeWidth="0.8"/>
        <line x1="30" y1="19" x2="30" y2="25" stroke="var(--brass)" strokeWidth="0.8"/>
        <line x1="370" y1="19" x2="370" y2="25" stroke="var(--brass)" strokeWidth="0.8"/>
        <text x="200" y="20" textAnchor="middle" fontFamily="var(--mono)" fontSize="7" fill="var(--brass)">340 cm</text>

        <line x1="22" y1="30" x2="22" y2="450" stroke="var(--brass)" strokeWidth="0.8"/>
        <line x1="19" y1="30" x2="25" y2="30" stroke="var(--brass)" strokeWidth="0.8"/>
        <line x1="19" y1="450" x2="25" y2="450" stroke="var(--brass)" strokeWidth="0.8"/>
        <text x="14" y="240" textAnchor="middle" fontFamily="var(--mono)" fontSize="7" fill="var(--brass)" transform="rotate(-90,14,240)">420 cm</text>
      </g>

      {/* Room labels */}
      <g data-label fontFamily="var(--mono)" fontSize="10" letterSpacing="1.5" fill="var(--ink)" textAnchor="middle">
        <text x="130" y="135">LIVING</text>
        <text x="300" y="100">KITCHEN</text>
        <text x="120" y="310">BED 01</text>
        <text x="290" y="290">BED 02</text>
        <text x="300" y="200">BATH</text>
      </g>

      {/* Corner crop marks */}
      <g stroke="var(--brass)" strokeWidth="0.8">
        <line x1="10" y1="30" x2="20" y2="30"/>
        <line x1="10" y1="30" x2="10" y2="40"/>
        <line x1="380" y1="30" x2="390" y2="30"/>
        <line x1="390" y1="30" x2="390" y2="40"/>
        <line x1="10" y1="450" x2="20" y2="450"/>
        <line x1="10" y1="450" x2="10" y2="440"/>
        <line x1="380" y1="450" x2="390" y2="450"/>
        <line x1="390" y1="450" x2="390" y2="440"/>
      </g>
    </svg>
    </div>
  );
}