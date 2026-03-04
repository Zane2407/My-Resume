import { EXPERIENCE } from "../data/data";
import { Tag, SectionTitle } from "./UI";

export default function Experience() {
  return (
    <section className="pb-20">
      <SectionTitle>work experience</SectionTitle>

      <div className="flex flex-col gap-6">
        {EXPERIENCE.map((exp, i) => (
          <div
            key={i}
            className="flex gap-5 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 transition-colors"
          >
            {/* Company initial badge */}
            <div className="w-12 h-12 rounded-xl bg-neutral-800 border border-neutral-700 flex-shrink-0 flex items-center justify-center text-green-400 font-black text-lg">
              {exp.initial}
            </div>

            <div className="flex-1 min-w-0">
              {/* Role + company */}
              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 mb-1">
                <h3 className="font-bold text-white">{exp.role}</h3>
                <span className="text-green-400 font-semibold text-sm">
                  {exp.company}
                </span>
              </div>

              {/* Period + location */}
              <div className="text-neutral-500 text-xs font-mono mb-3">
                {exp.period} · {exp.location}
              </div>

              <p className="text-neutral-400 text-sm leading-relaxed mb-3">
                {exp.desc}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((t) => (
                  <Tag key={t} label={t} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
