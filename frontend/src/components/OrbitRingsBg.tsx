export function OrbitRingsBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none flex items-center justify-center"
    >
      <div
        className="absolute w-[620px] h-[620px] rounded-full border border-amber-500/15"
        style={{ animation: "orbitSpinA 36s linear infinite" }}
      >
        <span className=" -top-1.5 left-1/2 -translate-x-1/2 absolute w-3 h-3 rounded-full bg-amber-500/35" />
      </div>
      <div
        className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-slate-900/10"
        style={{ animation: "orbitSpinB 28s linear infinite" }}
      />
    </div>
  );
}
