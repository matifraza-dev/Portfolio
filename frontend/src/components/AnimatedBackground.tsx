import { motion, useReducedMotion } from "framer-motion";

const BLOBS = [
  { cls: "top-[-12%] left-[-8%] h-[560px] w-[560px] bg-[#3eb3e9]/45", x: [0, 220, -60, 0], y: [0, 120, 200, 0], s: [1, 1.2, 0.95, 1], d: 18 },
  { cls: "top-[8%] right-[-10%] h-[520px] w-[520px] bg-[#7dd3fc]/55", x: [0, -200, 80, 0], y: [0, 160, -40, 0], s: [1, 0.9, 1.15, 1], d: 22 },
  { cls: "bottom-[-18%] left-[28%] h-[600px] w-[600px] bg-[#67e8f9]/35", x: [0, 160, -140, 0], y: [0, -120, 40, 0], s: [1, 1.1, 0.9, 1], d: 26 },
];

export function AnimatedBackground() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className={"absolute rounded-full blur-[100px] " + b.cls}
          animate={reduce ? undefined : { x: b.x, y: b.y, scale: b.s }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
