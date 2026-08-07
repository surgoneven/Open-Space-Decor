import { useEffect, useRef } from 'react';
import { observeOnce } from '../utils/animations';

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Fades + rises children into view the first time they cross into the
 * viewport. Purely additive — wraps existing markup without altering it.
 */
export default function RevealOnScroll({ children, delay = 0, className = '', style }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    observeOnce(el, () => {
      window.setTimeout(() => el.classList.add('revealed'), delay);
    }, 0.15);
  }, [delay]);

  return (
    <div ref={ref} className={`reveal-up ${className}`} style={style}>
      {children}
    </div>
  );
}