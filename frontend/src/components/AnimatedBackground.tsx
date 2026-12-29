import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const GRID = "48px 48px";
const line = (c: string) =>
  "linear-gradient(" + c + " 1px, transparent 1px), linear-gradient(90deg, " + c + " 1px, transparent 1px)";
const MASK = "radial-gradient(280px circle at var(--mx) var(--my), #000 0%, transparent 100%)";

export function AnimatedBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.setProperty("--mx", e.clientX + "px");
      el.style.setProperty("--my", e.clientY + "px");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ "--mx": "70%", "--my": "30%" } as CSSProperties}
    >
      <div className="absolute inset-0" style={{ backgroundImage: line("rgba(15,23,42,0.06)"), backgroundSize: GRID }} />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: line("rgba(62,179,233,0.7)"), backgroundSize: GRID, WebkitMaskImage: MASK, maskImage: MASK }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(62,179,233,0.12), transparent 70%)" }}
      />
    </div>
  );
}
