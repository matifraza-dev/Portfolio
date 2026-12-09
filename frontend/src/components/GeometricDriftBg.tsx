export function GeometricDriftBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div
        className="absolute top-24 left-[8%] w-28 h-28 border border-amber-500/20"
        style={{ animation: "geoDriftA 22s ease-in-out infinite" }}
      />
      <div
        className="absolute top-[42%] right-[10%] w-40 h-40 rounded-full border border-teal-400/15"
        style={{ animation: "geoDriftB 26s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-24 left-[22%] w-20 h-20 border border-current opacity-10"
        style={{ animation: "geoDriftA 28s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute top-[20%] right-[32%] w-16 h-16 rounded-full border border-amber-500/15"
        style={{ animation: "geoDriftB 20s ease-in-out infinite reverse" }}
      />
    </div>
  );
}
