import { useEffect, useRef } from 'react';
import { lerp } from '../utils/animations';
import { registerTick } from '../utils/globalLoop';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
}

/**
 * Subtle pointer-driven 3D tilt, smoothed with lerp so it settles instead
 * of snapping. Wraps its children in an extra div — any hover styling on
 * the children themselves (e.g. .service-card:hover) still works normally
 * since this only touches its own transform.
 *
 * Animates via the shared global tick loop (utils/globalLoop) rather than
 * its own requestAnimationFrame, so it stays in lockstep with every other
 * animated element on the page (cursor, hero background, etc.) instead of
 * drifting out of sync on a separate frame cadence.
 */
export default function TiltCard({ children, className = '', style, maxTilt = 7 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const cleanupTick = useRef<(() => void) | null>(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });

  useEffect(() => {
    return () => cleanupTick.current?.();
  }, []);

  const ensureTicking = () => {
    if (active.current) return;
    active.current = true;
    cleanupTick.current = registerTick(() => {
      current.current.rx = lerp(current.current.rx, target.current.rx, 0.14);
      current.current.ry = lerp(current.current.ry, target.current.ry, 0.14);
      const el = ref.current;
      if (el) {
        el.style.transform = `perspective(900px) rotateX(${current.current.rx}deg) rotateY(${current.current.ry}deg)`;
      }
      const dx = Math.abs(current.current.rx - target.current.rx);
      const dy = Math.abs(current.current.ry - target.current.ry);
      if (dx < 0.01 && dy < 0.01) {
        cleanupTick.current?.();
        cleanupTick.current = null;
        active.current = false;
      }
    });
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    target.current.ry = px * maxTilt * 2;
    target.current.rx = -py * maxTilt * 2;
    ensureTicking();
  };

  const handleLeave = () => {
    target.current.rx = 0;
    target.current.ry = 0;
    ensureTicking();
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', ...style }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}