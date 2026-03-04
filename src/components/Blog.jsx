import { BLOGS } from "../data/data";
import { SectionTitle } from "./UI";

export default function Blog() {
  return (
    <section id="blog" className="pb-20">
      <SectionTitle>latest blogs</SectionTitle>

      <div className="flex flex-col gap-4">
        {BLOGS.map((b, i) => (
          <article
            key={i}
            className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50 hover:border-neutral-600 transition-colors cursor-pointer group"
          >
            {/* Meta */}
            <div className="flex items-center gap-3 text-xs font-mono text-neutral-500 mb-3">
              <span>{b.date}</span>
              <span>·</span>
              <span>{b.readTime}</span>
            </div>

            {/* Title */}
            <h3 className="font-bold text-white text-lg mb-2 group-hover:text-green-400 transition-colors">
              {b.title}
            </h3>

            {/* Excerpt */}
            <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2">
              {b.excerpt}
            </p>

            <span className="inline-block mt-3 text-xs font-mono text-green-400">
              Read More →
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
