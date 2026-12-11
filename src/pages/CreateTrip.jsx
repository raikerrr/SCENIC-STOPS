import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { motion } from "framer-motion";
import { MapPin, Navigation, Sparkles } from "lucide-react";
import { generateScenicRouteTrip } from "../services/aiPlanner";
import { auth, db } from "../services/firebase";

function withTimeout(promise, ms = 6000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Firestore save timed out")), ms)
    ),
  ]);
}

export default function CreateTrip() {
  const navigate = useNavigate();
  const location = useLocation();
  const autoTriggeredRef = useRef(false);
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    days: 3,
    budget: "Moderate",
    travelers: "Friends",
    vibe: "Waterfalls, coastal sunsets, scenic ghats & local cafes",
  });

  const runGeneration = async (payload) => {
    setLoading(true);
    setStatusText("Charting scenic waypoints along your corridor...");
    try {
      const tripData = await generateScenicRouteTrip(payload);
      const record = {
        ...payload,
        tripData,
        userId: auth.currentUser?.uid || "guest",
        userEmail: auth.currentUser?.email || "guest",
      };

      setStatusText("Saving route & launching interactive map...");
      try {
        const docRef = await withTimeout(
          addDoc(collection(db, "trips"), {
            ...record,
            createdAt: serverTimestamp(),
          }),
          6000
        );
        navigate(`/trip/${docRef.id}`);
      } catch (dbErr) {
        console.warn("Firestore unavailable or rules unpublished, opening local session:", dbErr);
        const localId = `local-${Date.now()}`;
        localStorage.setItem(`scenic_trip_${localId}`, JSON.stringify(record));
        navigate(`/trip/${localId}`, { state: { tripRecord: record } });
      }
    } catch (error) {
      console.error("Trip creation error:", error);
      alert("Could not generate route: " + (error?.message || "Unknown error"));
    } finally {
      setLoading(false);
      setStatusText("");
    }
  };

  useEffect(() => {
    if (location.state?.preset) {
      setForm(location.state.preset);
      if (location.state.autoGenerate && !autoTriggeredRef.current) {
        autoTriggeredRef.current = true;
        runGeneration(location.state.preset);
      }
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await runGeneration(form);
  };

  return (
    <div className="cinematic-grid min-h-[calc(100vh-72px)] px-6 py-12">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card mx-auto max-w-3xl rounded-3xl p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Plan Your Scenic Route</h1>
          {location.state?.preset && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              Preset Loaded
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Enter your starting point and destination—we will map every scenic stop along the way.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase text-emerald-600 dark:text-emerald-400">
              <Navigation className="h-3.5 w-3.5" /> Starting From
            </label>
            <input
              required
              placeholder="e.g., Bengaluru"
              value={form.origin}
              onChange={(e) => setForm({ ...form, origin: e.target.value })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase text-cyan-600 dark:text-cyan-400">
              <MapPin className="h-3.5 w-3.5" /> Destination
            </label>
            <input
              required
              placeholder="e.g., Honnavar & Gokarna"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">Days</label>
            <input
              type="number"
              min="1"
              max="14"
              value={form.days}
              onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">Budget</label>
            <select
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            >
              <option value="Budget-Friendly">Budget-Friendly</option>
              <option value="Moderate">Moderate</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">Travelers</label>
            <select
              value={form.travelers}
              onChange={(e) => setForm({ ...form, travelers: e.target.value })}
              className="glass-input w-full rounded-xl px-4 py-3 text-sm"
            >
              <option value="Solo">Solo</option>
              <option value="Couple">Couple</option>
              <option value="Friends">Friends</option>
              <option value="Family">Family</option>
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label className="mb-1.5 block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
            What do you want to see on the way?
          </label>
          <input
            value={form.vibe}
            onChange={(e) => setForm({ ...form, vibe: e.target.value })}
            className="glass-input w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3.5 text-sm font-bold text-obsidian shadow-lg shadow-emerald-500/25 transition hover:brightness-110 disabled:opacity-60"
        >
          <Sparkles className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          {loading ? statusText || "Charting Scenic Stops..." : "Generate Interactive Route & Map"}
        </button>
      </motion.form>
    </div>
  );
}