export function AuroraRibbonsBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <svg
        className="w-[140%] h-[140%] -left-[20%] -top-[20%] absolute opacity-45 blur-2xl"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ribbonAmber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 191, 0, 0)" />
            <stop offset="45%" stopColor="rgba(255, 191, 0, 0.22)" />
            <stop offset="75%" stopColor="rgba(217, 83, 30, 0.14)" />
            <stop offset="100%" stopColor="rgba(217, 83, 30, 0)" />
          </linearGradient>
          <linearGradient id="ribbonSlate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(148, 163, 184, 0)" />
            <stop offset="50%" stopColor="rgba(100, 116, 139, 0.16)" />
            <stop offset="100%" stopColor="rgba(148, 163, 184, 0)" />
          </linearGradient>
        </defs>

        <path
          d="M-120,260 C220,120 480,440 840,240 C1040,130 1160,210 1340,160"
          fill="none"
          stroke="url(#ribbonAmber)"
          strokeWidth="110"
          strokeLinecap="round"
          style={{ animation: "auroraWaveA 26s ease-in-out infinite" }}
        />
        <path
          d="M-140,540 C260,660 540,340 880,520 C1060,610 1180,480 1360,540"
          fill="none"
          stroke="url(#ribbonSlate)"
          strokeWidth="120"
          strokeLinecap="round"
          style={{ animation: "auroraWaveB 32s ease-in-out infinite" }}
        />
      </svg>
    </div>
  );
}
