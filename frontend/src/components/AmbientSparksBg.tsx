import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  warm: boolean;
}

export function AmbientSparksBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const count = Math.min(42, Math.max(18, Math.floor((width * height) / 42000)));

    const sparks: Spark[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.22,
      r: 1.2 + Math.random() * 1.8,
      alpha: 0.14 + Math.random() * 0.24,
      warm: i % 3 !== 0,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of sparks) {
        if (!prefersReduced) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 150 && dist > 0.1) {
            const push = ((150 - dist) / 150) * 0.12;
            s.vx += (dx / dist) * push;
            s.vy += (dy / dist) * push;
          }

          s.vx *= 0.985;
          s.vy = s.vy * 0.985 - 0.002;
          if (s.vy < -0.45) s.vy = -0.45;

          s.x += s.vx + 0.08;
          s.y += s.vy;

          if (s.y < -12) {
            s.y = height + 12;
            s.x = Math.random() * width;
          }
          if (s.x > width + 12) s.x = -12;
          if (s.x < -12) s.x = width + 12;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(255, 191, 0, ${s.alpha.toFixed(3)})`
          : `rgba(148, 163, 184, ${(s.alpha * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    render();

    return () => {
      cancelAnimationFrame(rafOrAnimId());
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };

    function rafOrAnimId() {
      return animId;
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
