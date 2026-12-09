export function CrosshairDriftBg() {
  const marks = [
    { top: "14%", left: "12%", size: "text-sm", opacity: "opacity-20", anim: "crossDriftA 20s ease-in-out infinite" },
    { top: "24%", right: "16%", size: "text-base", opacity: "opacity-15", anim: "crossDriftB 24s ease-in-out infinite" },
    { top: "56%", left: "8%", size: "text-base", opacity: "opacity-15", anim: "crossDriftB 26s ease-in-out infinite reverse" },
    { top: "68%", right: "22%", size: "text-sm", opacity: "opacity-20", anim: "crossDriftA 22s ease-in-out infinite reverse" },
    { top: "38%", left: "46%", size: "text-xs", opacity: "opacity-10", anim: "crossDriftA 28s ease-in-out infinite" },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none font-mono"
    >
      {marks.map((m, i) => (
        <span
          key={i}
          style={{
            top: m.top,
            left: m.left,
            right: m.right,
            animation: m.anim,
          }}
          className={`absolute ${m.size} ${m.opacity} text-amber-600`}
        >
          +
        </span>
      ))}
    </div>
  );
}
