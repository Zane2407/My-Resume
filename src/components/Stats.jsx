import { LEETCODE } from "../data/data";

export default function Stats() {
  const { solved, total, rank, easy, medium, hard, recent } = LEETCODE;
  const pct = (solved / total) * 100;
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <section className="pb-20 grid md:grid-cols-2 gap-6">

      {/* ── GitHub ────────────────────────────────────── */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
        <h2 className="text-xl font-bold text-white mb-4">
          github<span className="text-green-400">.</span>
        </h2>

        {/* Contributions chart — swap username as needed */}
        <img
          src="https://ghchart.rshah.org/3bef94/torvalds"
          alt="GitHub contributions chart"
          className="w-full rounded opacity-70"
          onError={(e) => { e.target.style.display = "none"; }}
        />

        <p className="text-neutral-400 text-sm mt-4 font-mono">
          <span className="text-green-400 font-bold">yourusername</span>{" "}
          · github.com
        </p>
      </div>

      {/* ── LeetCode ──────────────────────────────────── */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
        <h2 className="text-xl font-bold text-white mb-4">
          leetcode<span className="text-green-400">.</span>
        </h2>

        <div className="flex items-center gap-6 mb-6">
          {/* Circular progress ring */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r={r} fill="none" stroke="#1f2937" strokeWidth="10" />
              <circle
                cx="64" cy="64" r={r}
                fill="none" stroke="#4ade80" strokeWidth="10"
                strokeDasharray={`${dash} ${circ - dash}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-white">{solved}</span>
              <span className="text-xs text-neutral-500 font-mono">/{total}</span>
            </div>
          </div>

          {/* Difficulty breakdown */}
          <div className="flex flex-col gap-2 text-sm font-mono">
            <div>
              <span className="text-green-300">Easy </span>
              <span className="text-white font-bold">{easy.solved}</span>
              <span className="text-neutral-600">/{easy.total}</span>
            </div>
            <div>
              <span className="text-yellow-300">Medium </span>
              <span className="text-white font-bold">{medium.solved}</span>
              <span className="text-neutral-600">/{medium.total}</span>
            </div>
            <div>
              <span className="text-red-400">Hard </span>
              <span className="text-white font-bold">{hard.solved}</span>
              <span className="text-neutral-600">/{hard.total}</span>
            </div>
            <div className="text-neutral-500 mt-1">
              Rank <span className="text-neutral-300">#{rank}</span>
            </div>
          </div>
        </div>

        {/* Recent submissions */}
        <div className="space-y-2">
          {recent.map((item, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span className="text-neutral-400 truncate max-w-[60%]">
                {item.title}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-green-400 font-mono">{item.status}</span>
                <span className="text-neutral-600 font-mono">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
