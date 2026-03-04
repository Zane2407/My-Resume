// ── App.jsx ─────────────────────────────────────────────────────────────────
// Root component — imports and composes every section in order.
// ─────────────────────────────────────────────────────────────────────────────

import Navbar     from "./components/Navbar";
import Hero       from "./components/Hero";
import Experience from "./components/Experience";
import Projects   from "./components/Projects";
import Skills     from "./components/Skills";
import Stats      from "./components/Stats";
import Blog       from "./components/Blog";
import Contact    from "./components/Contact";
import Footer     from "./components/Footer";

// ── Global styles injected once here ────────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');

  * { font-family: 'Syne', sans-serif; }
  .font-mono { font-family: 'Space Mono', monospace !important; }
  html { scroll-behavior: smooth; }

  ::-webkit-scrollbar { width: 4px; background: #111; }
  ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-up   { animation: fadeUp 0.7s ease both; }
  .fade-up-2 { animation: fadeUp 0.7s 0.15s ease both; }
  .fade-up-3 { animation: fadeUp 0.7s 0.30s ease both; }

  @keyframes pulse-dot { 0%,100%{ opacity:1; } 50%{ opacity:0.3; } }
  .pulse-dot { animation: pulse-dot 1.5s infinite; }

  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
`;

export default function App() {
  return (
    <>
      {/* Inject global CSS */}
      <style>{GLOBAL_STYLES}</style>

      <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 antialiased">

        {/* ── Fixed navigation ── */}
        <Navbar />

        {/* ── Page-width wrapper for most sections ── */}
        <main className="max-w-5xl mx-auto px-6">
          <Hero />
          <Experience />
        </main>

        {/* ── Projects carousel is intentionally full-width ── */}
        <Projects />

        {/* ── Back inside page-width wrapper ── */}
        <main className="max-w-5xl mx-auto px-6">
          <Skills />
          <Stats />
          <Blog />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}