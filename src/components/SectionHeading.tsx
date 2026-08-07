import { useEffect, useRef } from 'react';
import { observeOnce } from '../utils/animations';

interface Props {
  children: string;
  tag?: 'h1' | 'h2' | 'h3';
  style?: React.CSSProperties;
  className?: string;
}

export default function SectionHeading({ children, tag: Tag = 'h2', style, className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Wrap each char in a span inside overflow-hidden span, grouped by word
    // so the browser can only wrap between words, never mid-word.
    const words = children.split(' ');
    el.innerHTML = words.map((word) => {
      const charsHtml = word.split('').map((ch) =>
        `<span style="display:inline-block;overflow:hidden;line-height:1.1"><span style="display:inline-block;transform:translateY(100%);transition:transform 0.55s cubic-bezier(0.16,1,0.3,1)">${ch}</span></span>`
      ).join('');
      return `<span style="display:inline-block;white-space:nowrap;">${charsHtml}</span>`;
    }).join(' ');

    observeOnce(el, () => {
      const spans = el.querySelectorAll<HTMLSpanElement>('span > span');
      spans.forEach((s, i) => {
        s.style.transitionDelay = `${i * 50}ms`;
        s.style.transform = 'translateY(0)';
      });
    }, 0.15);
  }, [children]);

  return (
    <Tag
      ref={ref as React.RefObject<any>}
      className={className}
      style={{
        fontFamily: 'var(--display)', fontWeight: 500, lineHeight: 1.1,
        margin: 0,
        wordBreak: 'normal',
        overflowWrap: 'normal',
        hyphens: 'none',
        ...style,
      }}
    />
  );
}