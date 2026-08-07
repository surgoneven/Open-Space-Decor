// Intersection observer that fires once per element
export function observeOnce(el: Element, callback: () => void, threshold = 0.15) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        callback();
        io.unobserve(el);
      }
    }
  }, { threshold });
  io.observe(el);
  return io;
}

// Count-up animation
export function animateCount(
  el: HTMLElement,
  target: number,
  duration = 1800,
  decimals = 0,
) {
  const start = performance.now();
  function tick(now: number) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = eased * target;
    el.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toString();
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Typewriter with blinking cursor
export function typewriter(el: HTMLElement, text: string, speed = 35): Promise<void> {
  return new Promise((resolve) => {
    el.textContent = '';
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.cssText = 'animation: cursorBlink 0.7s step-end infinite; color: var(--brass)';
    el.appendChild(cursor);

    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        cursor.insertAdjacentText('beforebegin', text[i]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          cursor.remove();
          resolve();
        }, 600);
      }
    }, speed);
  });
}

// Lerp
export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
