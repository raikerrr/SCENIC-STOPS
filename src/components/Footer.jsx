import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian/80">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-7">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 px-5 py-2 text-xs tracking-wide text-slate-700 shadow-lg shadow-emerald-500/5 backdrop-blur-md dark:text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="font-medium">Crafted &amp; Made by</span>
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-sm font-extrabold tracking-normal text-transparent">
            Shashank Raiker
          </span>
        </div>
      </div>
    </footer>
  );
}