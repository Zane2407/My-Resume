// ── Shared tiny UI primitives ──────────────────────────────────────────────

export function Tag({ label, color }) {
  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-mono font-medium border"
      style={{
        borderColor: color || "#374151",
        color: color || "#9ca3af",
        background: "transparent",
      }}
    >
      {label}
    </span>
  );
}

export function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl font-bold text-white mb-8">
      {children}
      <span className="text-green-400">.</span>
    </h2>
  );
}

export function NavGlitch({ label }) {
  const doubled = label.split("").map((c) => c + c).join("");
  return (
    <span className="relative group font-mono text-sm font-semibold tracking-widest uppercase">
      <span
        className="absolute inset-0 text-green-400 opacity-0 group-hover:opacity-30 blur-[1px] select-none transition-opacity"
        aria-hidden="true"
      >
        {doubled}
      </span>
      <span className="relative">{doubled}</span>
    </span>
  );
}