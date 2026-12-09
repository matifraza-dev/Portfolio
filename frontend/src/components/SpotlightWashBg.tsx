import { useEffect, useRef } from "react";

export function SpotlightWashBg() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let targetX = window.innerWidth * 0.65;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let idleTime = 0;
    let lastMove = performance.now();

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      lastMove = performance.now();
    };

    const tick = (now: number) => {
      if (now - lastMove > 1800) {
        idleTime += 0.008;
        targetX = window.innerWidth * (0.58 + Math.cos(idleTime) * 0.14);
        targetY = window.innerHeight * (0.38 + Math.sin(idleTime * 0.8) * 0.12);
      }

      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;

      el.style.transform = `translate3d(${currentX - 340}px, ${currentY - 340}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div
        ref={spotRef}
        className="w-[680px] h-[680px] rounded-full blur-[130px] opacity-35 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 180, 84, 0.32) 0%, rgba(217, 83, 30, 0.14) 42%, transparent 72%)",
        }}
      />
    </div>
  );
}
