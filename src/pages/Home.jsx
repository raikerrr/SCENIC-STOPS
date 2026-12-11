import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  MapPin,
  Sparkles,
  Share2,
  ArrowRight,
  Zap,
  Route,
  Clock,
  SlidersHorizontal,
} from "lucide-react";

const PRESET_ROUTES = [
  {
    id: "honnavar-coast",
    category: "Coastal & Waterfalls",
    title: "Bengaluru → Honnavar & Gokarna",
    distance: "485 km",
    duration: "3 Days",
    accent: "from-emerald-400 to-teal-500",
    waypoints: ["Jog Falls", "Sharavathi Backwaters", "Apsarakonda", "Om Beach"],
    origin: "Bengaluru",
    destination: "Honnavar & Gokarna",
    days: 3,
    budget: "Moderate",
    travelers: "Friends",
    vibe: "Jog Falls, Sharavathi Valley, Apsarakonda, mangrove boardwalk & Om Beach sunset",
  },
  {
    id: "chikmagalur-peaks",
    category: "Misty Mountains",
    title: "Bengaluru → Chikmagalur",
    distance: "245 km",
    duration: "2 Days",
    accent: "from-cyan-400 to-emerald-500",
    waypoints: ["Belur Temple", "Mullayanagiri Peak", "Hebbe Falls", "Z Point"],
    origin: "Bengaluru",
    destination: "Chikmagalur",
    days: 2,
    budget: "Moderate",
    travelers: "Couple",
    vibe: "Mullayanagiri sunrise, Hebbe Falls, Z Point, estate cafes & Baba Budangiri",
  },
  {
    id: "wayanad-forest",
    category: "Forest & Heritage",
    title: "Mysuru → Wayanad",
    distance: "135 km",
    duration: "2 Days",
    accent: "from-teal-400 to-cyan-500",
    waypoints: ["Bandipur Tiger Reserve", "Edakkal Caves", "Soochipara Falls", "Banasura Dam"],
    origin: "Mysuru",
    destination: "Wayanad",
    days: 2,
    budget: "Budget-Friendly",
    travelers: "Friends",
    vibe: "Bandipur forest drive, Edakkal Caves, Soochipara Falls, Banasura Dam & tea estates",
  },
  {
    id: "hampi-boulders",
    category: "Forest & Heritage",
    title: "Bengaluru → Hampi",
    distance: "340 km",
    duration: "3 Days",
    accent: "from-emerald-500 to-cyan-400",
    waypoints: ["Chitradurga Fort", "Vittala Temple", "Matanga Hill", "Sanapur Lake"],
    origin: "Bengaluru",
    destination: "Hampi",
    days: 3,
    budget: "Budget-Friendly",
    travelers: "Solo",
    vibe: "Chitradurga Fort stopover, boulder sunsets at Matanga Hill, coracle ride & heritage ruins",
  },
];

const CATEGORIES = ["All Routes", "Coastal & Waterfalls", "Misty Mountains", "Forest & Heritage"];

function SpotlightPresetCard({ preset, onLaunch }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onLaunch(preset, false)}
      className="glass-card group relative cursor-pointer overflow-hidden rounded-3xl p-6 transition-all hover:border-emerald-500/50"
    >
      {/* Dynamic Cursor-Tracking Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(16, 185, 129, 0.18), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              {preset.category}
            </span>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Route className="h-3.5 w-3.5 text-cyan-500" /> {preset.distance}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-emerald-500" /> {preset.duration}
              </span>
            </div>
          </div>

          <h3 className="mt-4 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-300">
            {preset.title}
          </h3>

          {/* Animated Waypoint Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {preset.waypoints.map((wp, i) => (
              <span
                key={wp}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-900/10 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {wp}
                {i < preset.waypoints.length - 1 && (
                  <span className="ml-1 text-slate-400">&rarr;</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Dual Action Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-900/10 pt-4 dark:border-white/10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(preset, false);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Customize
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(preset, true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2 text-xs font-bold text-obsidian shadow-md shadow-emerald-500/20 transition group-hover:scale-105"
          >
            <Zap className="h-3.5 w-3.5" /> Instant Generate
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All Routes");

  const filteredPresets =
    activeCategory === "All Routes"
      ? PRESET_ROUTES
      : PRESET_ROUTES.filter((r) => r.category === activeCategory);

  const handleLaunchPreset = (preset, autoGenerate) => {
    navigate("/create", {
      state: {
        autoGenerate,
        preset: {
          origin: preset.origin,
          destination: preset.destination,
          days: preset.days,
          budget: preset.budget,
          travelers: preset.travelers,
          vibe: preset.vibe,
        },
      },
    });
  };

  return (
    <div className="cinematic-grid relative min-h-screen overflow-hidden">
      {/* Cinematic Multi-Layered Ambient Aurora */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 50, -20, 0], y: [0, -35, 20, 0], scale: [1, 1.12, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 -left-24 h-[28rem] w-[28rem] rounded-full bg-emerald-400/25 blur-[130px] dark:bg-emerald-500/15"
        />
        <motion.div
          animate={{ x: [0, -45, 25, 0], y: [0, 40, -25, 0], scale: [1, 1.15, 0.92, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-24 h-[30rem] w-[30rem] rounded-full bg-cyan-400/25 blur-[140px] dark:bg-cyan-500/15"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-14 sm:py-20">
        {/* Hero Block */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-emerald-700 backdrop-blur-md dark:text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> CINEMATIC AI ROUTE &amp; WAYPOINT ENGINE
          </motion.div>

          <h1 className="mt-6 bg-gradient-to-br from-slate-950 via-emerald-700 to-cyan-600 bg-clip-text text-4xl font-black tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-emerald-300 sm:text-6xl sm:leading-[1.1]">
            Every Hidden Viewpoint Along Your Journey, Mapped.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            Chart waterfalls, misty ghat viewpoints, coastal sunsets, and boutique stays in exact
            driving sequence—rendered on an interactive dark &amp; light route canvas.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/create"
              className="group flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-4 text-sm font-extrabold text-obsidian shadow-2xl shadow-emerald-500/30 transition-all hover:scale-105 hover:brightness-110"
            >
              Build Custom Route
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Dynamic Filterable Preset Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20"
        >
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Curated Expeditions
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                Explore Dynamic Scenic Presets
              </h2>
            </div>

            {/* Animated Category Pill Switcher */}
            <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-900/10 bg-white/60 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? "text-obsidian"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="presetCategoryPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-7 grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredPresets.map((preset) => (
                <SpotlightPresetCard
                  key={preset.id}
                  preset={preset}
                  onLaunch={handleLaunchPreset}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.section>

        {/* Feature Glass Pillars */}
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Zero-Backtrack Routing",
              desc: "Stops are sequenced chronologically along your highway or coastal corridor.",
            },
            {
              icon: MapPin,
              title: "Interactive Live Route Map",
              desc: "Click any stop card to fly the map camera, inspect detours, and launch turn-by-turn navigation.",
            },
            {
              icon: Share2,
              title: "Instant Shareable Links",
              desc: "Every generated route gets a public link you can send to friends in one tap.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * (idx + 1) }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}