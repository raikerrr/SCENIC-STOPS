import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-slate-600 dark:text-slate-400 sm:flex-row">
        <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
          <Compass className="h-4 w-4 text-emerald-500" />
          <span>ScenicStops &mdash; AI Road Trip &amp; Corridor Architect</span>
        </div>

        <p className="font-medium">
          Made by{" "}
          <a
            href="https://raiker-portfolio.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Shashank Raiker
          </a>
        </p>

        <div className="flex items-center gap-4 font-semibold">
          <a
            href="https://raiker-portfolio.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            Portfolio
          </a>
          <a
            href="https://github.com/raikerrr/SCENIC-STOPS"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}