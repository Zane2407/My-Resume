import { useState, useRef } from "react";
import { PROJECTS } from "../data/data";
import { Tag, SectionTitle } from "./UI";

function ProjectCard({ project, isActive }) {
  return (
    <div
      className={`min-w-[340px] max-w-[380px] rounded-xl border border-neutral-800 bg-neutral-900/80 p-6 flex-shrink-0 transition-all duration-300 ${
        isActive ? "scale-100 opacity-100" : "scale-95 opacity-50"
      }`}
      style={{ boxShadow: isActive ? `0 0 30px ${project.color}22` : "none" }}
    >
      {/* Placeholder image area */}
      <div
        className="w-full h-36 rounded-lg mb-4 flex items-center justify-center text-4xl font-black"
        style={{ background: `${project.color}18`, color: project.color }}
      >
        {"</>"}
      </div>

      <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
      <p className="text-neutral-400 text-sm leading-relaxed mb-4">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <Tag key={t} label={t} color={project.color} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const carouselRef = useRef(null);

  // Track active card on scroll
  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const cards = el.querySelectorAll(".card-item");
    let closest = 0, minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    setActiveProject(closest);
  };

  const scrollTo = (i) => {
    setActiveProject(i);
    const el = carouselRef.current;
    const cards = el?.querySelectorAll(".card-item");
    if (cards?.[i]) {
      cards[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section id="projects" className="pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>featured projects</SectionTitle>
      </div>

      {/* Full-width scrollable carousel */}
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className="flex gap-5 overflow-x-auto px-[calc(50vw-190px)] pb-4 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {PROJECTS.map((p, i) => (
          <div key={p.title} className="card-item snap-center">
            <ProjectCard project={p} isActive={activeProject === i} />
          </div>
        ))}
      </div>

      {/* Dot navigation */}
      <div className="flex justify-center gap-2 mt-4">
        {PROJECTS.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeProject === i
                ? "bg-green-400 w-6"
                : "bg-neutral-600 w-2"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
