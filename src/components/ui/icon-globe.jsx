import { useEffect, useRef } from "react";

const RADIUS = 0.42; // fraction of the globe's width

// Spread points evenly over a unit sphere (Fibonacci lattice).
function spherePoints(count) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r];
  });
}

/** A rotating 3D globe of skill icons. Moving the pointer over it steers the spin. */
export default function IconGlobe({ items }) {
  const boxRef = useRef(null);
  const nodes = useRef([]);
  const speed = useRef({ x: 0.0025, y: 0.005 });

  useEffect(() => {
    const box = boxRef.current;
    const points = spherePoints(items.length);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) speed.current = { x: 0, y: 0 };
    let frame;

    const draw = () => {
      const size = box.clientWidth;
      const { x: ax, y: ay } = speed.current;
      points.forEach((p, i) => {
        let [x, y, z] = p;
        [x, z] = [x * Math.cos(ay) - z * Math.sin(ay), x * Math.sin(ay) + z * Math.cos(ay)];
        [y, z] = [y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)];
        points[i] = [x, y, z];
        const node = nodes.current[i];
        if (!node) return;
        const depth = (z + 1) / 2; // 0 = back, 1 = front
        node.style.transform = `translate(-50%, -50%) translate(${x * size * RADIUS}px, ${y * size * RADIUS}px) scale(${0.6 + depth * 0.6})`;
        node.style.opacity = 0.3 + depth * 0.7;
        node.style.zIndex = Math.round(depth * 100);
      });
      frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, [items]);

  const steer = (e) => {
    const rect = boxRef.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    speed.current = { x: dy * 0.035, y: dx * 0.035 };
  };

  const reset = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    speed.current = still ? { x: 0, y: 0 } : { x: 0.0025, y: 0.005 };
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={steer}
      onPointerLeave={reset}
      role="img"
      aria-label={`Rotating globe of skills: ${items.map((s) => s.name).join(", ")}`}
      className="relative mx-auto aspect-square w-full max-w-md select-none"
    >
      <div aria-hidden="true" className="absolute inset-1/4 rounded-full bg-accent/20 blur-3xl" />
      {items.map(({ name, icon: Icon, color }, i) => (
        <span
          key={name}
          ref={(el) => (nodes.current[i] = el)}
          title={name}
          className="absolute left-1/2 top-1/2 flex flex-col items-center"
        >
          <Icon className="h-8 w-8 sm:h-10 sm:w-10" style={{ color }} />
        </span>
      ))}
    </div>
  );
}
