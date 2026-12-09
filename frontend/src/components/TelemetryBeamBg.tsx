import { useEffect, useRef } from "react";

interface PulsePoint {
  xRatio: number;
  yRatio: number;
  phase: number;
  speed: number;
}

export function TelemetryBeamBg() {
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

    const mouse = { x: width * 0.65, y: height * 0.35 };
    const smoothMouse = { x: mouse.x, y: mouse.y };
    let beamPos = 0;

    const points: PulsePoint[] = [
      { xRatio: 0.14, yRatio: 0.22, phase: 0.2, speed: 0.018 },
      { xRatio: 0.84, yRatio: 0.19, phase: 1.4, speed: 0.015 },
      { xRatio: 0.76, yRatio: 0.58, phase: 2.7, speed: 0.02 },
      { xRatio: 0.22, yRatio: 0.72, phase: 4.1, speed: 0.016 },
      { xRatio: 0.52, yRatio: 0.34, phase: 5.2, speed: 0.014 },
    ];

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

      if (!prefersReduced) {
        beamPos = (beamPos + 0.0018) % 1;
        smoothMouse.x += (mouse.x - smoothMouse.x) * 0.06;
        smoothMouse.y += (mouse.y - smoothMouse.y) * 0.06;
      }

      // 1. Slow sweeping vertical beam across the viewport
      const sweepX = beamPos * width;
      const beamGrad = ctx.createLinearGradient(sweepX - 160, 0, sweepX + 160, 0);
      beamGrad.addColorStop(0, "rgba(217, 83, 30, 0)");
      beamGrad.addColorStop(0.5, "rgba(217, 83, 30, 0.065)");
      beamGrad.addColorStop(1, "rgba(217, 83, 30, 0)");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(Math.max(0, sweepX - 160), 0, 320, height);

      // 2. Subtle cursor-linked horizontal & vertical alignment hairlines
      const lineAlpha = 0.075;
      ctx.strokeStyle = `rgba(15, 23, 42, ${lineAlpha})`;
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(smoothMouse.x, 0);
      ctx.lineTo(smoothMouse.x, height);
      ctx.moveTo(0, smoothMouse.y);
      ctx.lineTo(width, smoothMouse.y);
      ctx.stroke();

      // 3. Precision telemetry nodes with expanding rings
      for (const p of points) {
        const px = p.xRatio * width;
        const py = p.yRatio * height;
        if (!prefersReduced) p.phase += p.speed;

        const ringProgress = (Math.sin(p.phase) + 1) * 0.5;
        const ringRadius = 5 + ringProgress * 16;
        const ringAlpha = (1 - ringProgress) * 0.22;

        const distToCursor = Math.hypot(smoothMouse.x - px, smoothMouse.y - py);
        const proximity = distToCursor < 220 ? 1 - distToCursor / 220 : 0;

        ctx.beginPath();
        ctx.arc(px, py, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 83, 30, ${(ringAlpha + proximity * 0.25).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 2.2 + proximity * 1.5, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.15
            ? `rgba(217, 83, 30, ${(0.45 + proximity * 0.45).toFixed(3)})`
            : "rgba(15, 23, 42, 0.28)";
        ctx.fill();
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
