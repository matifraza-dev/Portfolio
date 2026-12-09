export function TopographicWaveBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <svg
        className="w-full h-full opacity-45"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          d="M-120,210 C240,110 480,330 860,220 C1140,140 1320,260 1560,190"
          fill="none"
          stroke="rgba(217, 83, 30, 0.22)"
          strokeWidth="1.5"
          style={{ animation: "waveDriftA 16s ease-in-out infinite" }}
        />
        <path
          d="M-120,440 C300,540 560,310 940,430 C1200,510 1360,380 1560,450"
          fill="none"
          stroke="rgba(32, 201, 151, 0.24)"
          strokeWidth="1.5"
          style={{ animation: "waveDriftB 20s ease-in-out infinite" }}
        />
        <path
          d="M-120,690 C260,590 540,790 920,670 C1180,590 1350,720 1560,650"
          fill="none"
          stroke="rgba(15, 23, 42, 0.12)"
          strokeWidth="1.25"
          style={{ animation: "waveDriftA 24s ease-in-out infinite reverse" }}
        />
      </svg>
    </div>
  );
}
