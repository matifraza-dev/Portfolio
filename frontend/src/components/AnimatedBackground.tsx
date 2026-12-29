import { motion } from "framer-motion";

const BLOBS = [
  { cls: "top-[-10%] left-[-5%] h-[520px] w-[520px] bg-[#3eb3e9]/30", x: [0, 160, -40, 0], y: [0, 80, 140, 0], d: 26 },
  { cls: "top-[25%] right-[-8%] h-[480px] w-[480px] bg-[#7dd3fc]/35", x: [0, -140, 60, 0], y: [0, 100, -60, 0], d: 32 },
  { cls: "bottom-[-15%] left-[30%] h-[560px] w-[560px] bg-[#0369A1]/15", x: [0, 120, -100, 0], y: [0, -90, 30, 0], d: 38 },
];

export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className={"absolute rounded-full blur-[110px] " + b.cls}
          animate={{ x: b.x, y: b.y }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
