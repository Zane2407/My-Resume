import { useState } from "react";
// import { SectionTitle } from "./UI";

const SOCIALS = [
  { name: "GitHub",   icon: "🐙", href: "#" },
  { name: "LinkedIn", icon: "💼", href: "#" },
  { name: "Twitter",  icon: "🐦", href: "#" },
  { name: "Hashnode", icon: "📝", href: "#" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    // Wire up your email API / form handler here
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="pb-28">
      <SectionTitle>let's connect</SectionTitle>
      <p className="text-neutral-400 mb-8 text-sm -mt-4">
        I'd love to hear from you! Whether you have a question, want to discuss
        a project, or just want to say hi.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* ── Contact form ──────────────────────────────── */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
          <h3 className="font-bold text-white mb-5">
            send a message<span className="text-green-400">.</span>
          </h3>

          <div className="flex flex-col gap-4">
            <input
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-green-400 transition-colors"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-green-400 transition-colors"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              rows={4}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-green-400 transition-colors resize-none"
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              onClick={handleSubmit}
              className={`w-full py-3 rounded-lg font-bold text-sm transition-colors ${
                sent
                  ? "bg-green-300 text-black cursor-default"
                  : "bg-green-400 text-black hover:bg-green-300"
              }`}
            >
              {sent ? "✓ Message Sent!" : "Send Message"}
            </button>
          </div>
        </div>

        {/* ── Right column ──────────────────────────────── */}
        <div className="flex flex-col gap-5">
          {/* Schedule */}
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
            <h3 className="font-bold text-white mb-3">
              schedule a meeting<span className="text-green-400">.</span>
            </h3>
            <p className="text-neutral-400 text-sm mb-4">
              Prefer a face-to-face conversation? Book a 30-minute video call on
              Google Meet.
            </p>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-neutral-700 mb-3">
              <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-green-400 font-black text-sm">
                YN
              </div>
              <div>
                <p className="text-white text-sm font-semibold">30-Minute Discovery Call</p>
                <p className="text-neutral-500 text-xs">Let's discuss your project goals</p>
              </div>
            </div>
            <button className="w-full py-3 rounded-lg border border-neutral-700 text-white font-semibold text-sm hover:border-green-400 hover:text-green-400 transition-colors">
              📅 Schedule a Meeting
            </button>
          </div>

          {/* Socials */}
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
            <h3 className="font-bold text-white mb-4">
              follow & connect<span className="text-green-400">.</span>
            </h3>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map(({ name, icon, href }) => (
                <a
                  key={name}
                  href={href}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-700 text-sm text-neutral-300 hover:border-green-400 hover:text-green-400 transition-colors"
                >
                  <span>{icon}</span>
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
