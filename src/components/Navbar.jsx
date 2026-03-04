import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/data";
import { NavGlitch } from "./UI";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur border-b border-neutral-800/60"
          : ""
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-mono text-white text-base font-bold tracking-tight">
          your<span className="text-green-400">.</span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <NavGlitch label={l.label} />
            </a>
          ))}
        </div>

        {/* Mobile hamburger hint */}
        <button className="md:hidden text-neutral-400 hover:text-white transition-colors font-mono text-xs border border-neutral-700 px-3 py-1 rounded">
          menu
        </button>
      </div>
    </nav>
  );
}
