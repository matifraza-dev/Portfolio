import { useEffect, useRef } from "react";

export function DotRippleBg() {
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
    const spacing = 36;
    let tick = 0;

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
      if (!prefersReduced) tick += 0.025;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);

          // Subtle ambient wave + cursor proximity boost
          const wave = Math.sin(x * 0.012 + y * 0.012 + tick) * 0.5 + 0.5;
          const hover = dist < 170 ? 1 - dist / 170 : 0;

          const radius = 1.1 + wave * 0.45 + hover * 2.1;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);

          if (hover > 0.05) {
            ctx.fillStyle = `rgba(217, 83, 30, ${(0.18 + hover * 0.55).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(15, 23, 42, ${(0.07 + wave * 0.08).toFixed(3)})`;
          }

          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
