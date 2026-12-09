export function SoftOrbBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div
        className="absolute -top-32 -left-32 h-[560px] w-[560px] rounded-full blur-[120px] opacity-45"
        style={{
          background: "radial-gradient(circle, #FFB454 0%, rgba(217, 83, 30, 0.25) 45%, transparent 72%)",
          animation: "orbFloatA 14s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/4 -right-32 h-[540px] w-[540px] rounded-full blur-[120px] opacity-40"
        style={{
          background: "radial-gradient(circle, #20C997 0%, rgba(32, 201, 151, 0.2) 45%, transparent 72%)",
          animation: "orbFloatB 18s ease-in-out infinite",
        }}
      />
    </div>
  );
}
