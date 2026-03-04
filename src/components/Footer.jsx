export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-neutral-500 text-sm font-mono">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <p className="text-neutral-600 text-xs font-mono">
          Still scrolling? You made it to the end 🎉
        </p>
      </div>
    </footer>
  );
}
