export function DiagonalLightBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div
        className="absolute -top-1/2 -left-1/3 w-[140%] h-[360px] -rotate-12 opacity-30 blur-[80px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255, 180, 84, 0.28) 45%, rgba(217, 83, 30, 0.16) 65%, transparent 100%)",
          animation: "lightSweepA 19s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/3 -left-1/3 w-[140%] h-[280px] -rotate-12 opacity-25 blur-[90px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(32, 201, 151, 0.22) 50%, transparent 100%)",
          animation: "lightSweepB 24s ease-in-out infinite",
        }}
      />
    </div>
  );
}
