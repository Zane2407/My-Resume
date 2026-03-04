import { SKILLS } from "../data/data";
import { SectionTitle } from "./UI";

export default function Skills() {
  return (
    <section id="skills" className="pb-20">
      <SectionTitle>technical skills</SectionTitle>

      {/* Infinite marquee row */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50 py-6">
        <div className="flex gap-6 w-max" style={{ animation: "marquee 22s linear infinite" }}>
          {/* Duplicate for seamless loop */}
          {[...SKILLS, ...SKILLS].map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 w-14 flex-shrink-0 group cursor-default"
            >
              <img
                src={`https://skillicons.dev/icons?i=${s}`}
                alt={s}
                className="w-10 h-10 transition-transform group-hover:scale-110"
                loading="lazy"
              />
              <span className="text-neutral-500 text-xs font-mono group-hover:text-neutral-300 transition-colors">
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
