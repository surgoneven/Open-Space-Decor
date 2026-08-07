import { useEffect, useRef } from 'react';
import { observeOnce, typewriter } from '../utils/animations';

interface Props { text: string; }

export default function EyebrowLabel({ text }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    observeOnce(el, () => typewriter(el, text, 35), 0.2);
  }, [text]);

  return (
    <span
      ref={ref}
      style={{
        fontFamily: 'var(--mono)', fontSize: '0.7rem', letterSpacing: '0.14em',
        textTransform: 'uppercase', color: 'var(--brass-dark)', display: 'block',
        marginBottom: '1rem',
      }}
    />
  );
}
