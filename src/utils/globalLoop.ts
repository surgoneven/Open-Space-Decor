type TickFn = () => void;

const fns: TickFn[] = [];
let rafId: number | null = null;

function loop() {
  for (const fn of fns) fn();
  rafId = requestAnimationFrame(loop);
}

export function registerTick(fn: TickFn): () => void {
  fns.push(fn);
  if (rafId === null) rafId = requestAnimationFrame(loop);
  return () => {
    const i = fns.indexOf(fn);
    if (i > -1) fns.splice(i, 1);
    if (fns.length === 0 && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}

// Mouse position (updated once, shared by all effects)
export const mouse = { x: 0, y: 0 };

export function initMouseTracking() {
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
    document.documentElement.style.setProperty('--my', `${e.clientY}px`);
  }, { passive: true });
}