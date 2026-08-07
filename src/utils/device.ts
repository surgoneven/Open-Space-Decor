export type DeviceTier = 'low' | 'mid' | 'high';

export function getDeviceTier(): DeviceTier {
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as any).deviceMemory ?? 4;
  const saveData = (navigator as any).connection?.saveData ?? false;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (saveData || prefersReduced || cores < 4 || memory < 2) return 'low';
  if (cores < 8 || memory < 4) return 'mid';
  return 'high';
}

export function initDeviceClasses() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tier = getDeviceTier();
  const isMobile = window.matchMedia('(pointer: coarse)').matches;

  document.documentElement.classList.toggle('reduced-motion', prefersReduced);
  document.documentElement.classList.toggle('low-end', tier === 'low');
  document.documentElement.classList.toggle('touch-device', isMobile);
  document.documentElement.setAttribute('data-tier', tier);
}

export function isLowEnd(): boolean {
  return document.documentElement.classList.contains('low-end');
}

export function isTouchDevice(): boolean {
  return document.documentElement.classList.contains('touch-device');
}
