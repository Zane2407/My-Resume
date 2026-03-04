import { useState, useEffect } from "react";

export default function Hero() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="pt-36 pb-20">
      <div className="flex flex-col md:flex-row md:items-start gap-10">

        {/* ── Left: text ─────────────────────────────── */}
        <div className="flex-1 fade-up">
          {/* Location badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-700 text-xs font-mono text-neutral-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
            New Delhi, IN · IST {time}
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-3">
            Your Name
          </h1>
          <p className="text-xl text-green-400 font-semibold font-mono mb-6">
            Full Stack Developer
          </p>

          <p className="text-neutral-400 leading-relaxed max-w-xl mb-8">
            Hey there! 👋 I'm a full-stack developer who loves building products
            that people actually use. Currently wrapping up my CS degree while
            specializing in AI web integrations. I build with{" "}
            <span className="text-white font-semibold">Next.js</span>,{" "}
            <span className="text-white font-semibold">TypeScript</span>, and{" "}
            <span className="text-white font-semibold">React</span>, always
            focused on shipping fast and iterating based on feedback.
          </p>

          {/* Wakatime-style stats card */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-8 font-mono text-xs">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
              <span className="text-neutral-300 font-semibold text-sm">
                Coding Activity
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-2">
              {[
                ["Today", "2h 19m"],
                ["Yesterday", "2h 8m"],
                ["This Week", "16h 23m"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-neutral-500">{k}</div>
                  <div className="text-white font-bold">{v}</div>
                </div>
              ))}
            </div>
            <div className="text-neutral-500 mt-2">
              Languages:{" "}
              <span className="text-neutral-300">
                TypeScript, Vue.js, JSON, JavaScript
              </span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            {[
              ["Blog", "#blog"],
              ["Resume", "#contact"],
              ["Email", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="px-5 py-2 rounded-lg border border-neutral-700 text-sm font-semibold text-white hover:border-green-400 hover:text-green-400 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: avatar ───────────────────────────── */}
        <div className="fade-up-2 flex-shrink-0">
          <div className="relative w-44 h-44 md:w-52 md:h-52">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-400/20 to-transparent rotate-3" />
            <div className="relative w-full h-full rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center text-7xl font-black text-green-400 overflow-hidden">
              <span>YN</span>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
