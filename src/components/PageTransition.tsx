interface Props { phase: 'idle' | 'enter' | 'exit'; }

export default function PageTransition({ phase }: Props) {
  if (phase === 'idle') return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'var(--teal)',
        zIndex: 9998,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: phase === 'enter' ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: phase === 'enter' ? 'left' : 'right',
        transition: 'transform 320ms cubic-bezier(0.76,0,0.24,1)',
        pointerEvents: 'none',
      }}
    >
      {phase === 'enter' && (
        <div style={{ opacity: 0.6, animation: 'fadeIn 80ms 200ms forwards' }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="2" y="2" width="36" height="36" stroke="#A9763D" strokeWidth="1.5"/>
            <text x="20" y="24" textAnchor="middle" fill="#A9763D" fontFamily="var(--mono)" fontSize="10" letterSpacing="2">OSD</text>
          </svg>
        </div>
      )}
    </div>
  );
}
