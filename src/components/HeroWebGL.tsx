import { useEffect, useRef } from 'react';
import { isLowEnd } from '../utils/device';
import { registerTick, mouse } from '../utils/globalLoop';
import { lerp } from '../utils/animations';

export default function HeroWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isLowEnd()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let scene: import('three').Scene;
    let camera: import('three').PerspectiveCamera;
    let renderer: import('three').WebGLRenderer;
    let mesh: import('three').LineSegments;
    let cleanup: (() => void) | null = null;
    let destroyed = false;

    // Defer the heavy setup (dynamic import + geometry construction) to
    // browser idle time. Without this, the synchronous plane/edges/particle
    // geometry work can land in the same frame as the hero text's reveal
    // animation kicking off, competing for the main thread and making the
    // text stagger stall/bunch up instead of cascading smoothly.
    const runSetup = () => {
      import('three').then((THREE) => {
      if (destroyed) return;

      // Setup renderer
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      renderer.setPixelRatio(dpr);
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      renderer.setClearColor(0x000000, 0);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
      camera.position.set(0, 4, 10);
      camera.rotation.x = -0.3;

      // Plane geometry wireframe
      const segments = isLowEnd() ? 20 : 40;
      const geo = new THREE.PlaneGeometry(20, 20, segments, segments);
      geo.rotateX(-Math.PI / 2);

      const mat = new THREE.LineBasicMaterial({ color: 0x1E3A35, transparent: true, opacity: 0 });
      const edges = new THREE.EdgesGeometry(geo);
      mesh = new THREE.LineSegments(edges, mat);
      scene.add(mesh);

      // Sparse floating brass particle layer for extra depth
      const particleCount = isLowEnd() ? 0 : 60;
      let particles: import('three').Points | null = null;
      let particleMat: import('three').PointsMaterial | null = null;
      if (particleCount > 0) {
        const particleGeo = new THREE.BufferGeometry();
        const posArr = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          posArr[i * 3] = (Math.random() - 0.5) * 18;
          posArr[i * 3 + 1] = Math.random() * 5 + 0.5;
          posArr[i * 3 + 2] = (Math.random() - 0.5) * 18;
        }
        particleGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
        particleMat = new THREE.PointsMaterial({ color: 0xA9763D, size: 0.05, transparent: true, opacity: 0 });
        particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);
      }

      const positions = geo.attributes.position;
      const origY = new Float32Array(positions.count);
      for (let i = 0; i < positions.count; i++) origY[i] = positions.getY(i);

      let targetRotX = -0.3;
      let targetRotY = 0;
      let currentRotX = -0.3;
      let currentRotY = 0;
      let uTime = 0;
      let introOpacity = 0;
      const baseOpacity = 0.18;
      const particleBaseOpacity = 0.35;

      const tick = () => {
        uTime += 0.016;

        // Smooth intro fade-in on mount
        introOpacity = lerp(introOpacity, 1, 0.02);

        // Animate vertices
        const pos = geo.attributes.position as import('three').BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          pos.setY(i, origY[i] + Math.sin(x * 0.8 + uTime * 0.4) * 0.15);
        }
        pos.needsUpdate = true;
        // We skip rebuilding edges and just update plane positions for visual effect

        // Parallax from mouse — camera look + mesh depth shift for a layered feel
        const nx = (mouse.x / window.innerWidth - 0.5) * 2;
        const ny = (mouse.y / window.innerHeight - 0.5) * 2;
        targetRotX = -0.3 + ny * 0.035;
        targetRotY = nx * 0.035;
        currentRotX = lerp(currentRotX, targetRotX, 0.05);
        currentRotY = lerp(currentRotY, targetRotY, 0.05);
        camera.rotation.x = currentRotX;
        camera.rotation.y = currentRotY;

        mesh.position.x = lerp(mesh.position.x, nx * -0.35, 0.04);
        mesh.position.z = lerp(mesh.position.z, ny * 0.25, 0.04);

        if (particles) {
          particles.rotation.y += 0.0006;
          particles.position.x = lerp(particles.position.x, nx * 0.6, 0.03);
        }

        // Fade on scroll
        const scrollFraction = Math.min(window.scrollY / window.innerHeight, 1);
        mat.opacity = baseOpacity * introOpacity * (1 - scrollFraction);
        if (particleMat) particleMat.opacity = particleBaseOpacity * introOpacity * (1 - scrollFraction);

        renderer.render(scene, camera);
      };

      cleanup = registerTick(tick);

      const handleResize = () => {
        if (!canvas) return;
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', handleResize, { passive: true });
      });
    };

    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleWindow = window as IdleWindow;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(runSetup, { timeout: 800 });
    } else {
      timeoutId = setTimeout(runSetup, 200);
    }

    return () => {
      destroyed = true;
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      cleanup?.();
      renderer?.dispose();
    };
  }, []);

  if (isLowEnd()) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none', transform: 'translateZ(0)',
      }}
      aria-hidden="true"
    />
  );
}