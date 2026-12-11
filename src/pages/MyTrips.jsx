import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { MapPin, ArrowRight } from "lucide-react";
import { auth, db } from "../services/firebase";

export default function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      try {
        const uid = user?.uid || "guest";
        const q = query(collection(db, "trips"), where("userId", "==", uid));
        const snap = await getDocs(q);
        setTrips(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("Error fetching trips:", err);
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-sm text-slate-500">Loading saved routes...</div>;
  }

  return (
    <div className="cinematic-grid mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">My Saved Scenic Routes</h1>
      {trips.length === 0 ? (
        <div className="glass-card mt-8 rounded-3xl p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">No saved routes yet.</p>
          <Link
            to="/create"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-extrabold text-obsidian"
          >
            Create Your First Route <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {trips.map((t) => (
            <Link
              key={t.id}
              to={`/trip/${t.id}`}
              className="glass-card rounded-2xl p-5 transition hover:border-emerald-500/40"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <MapPin className="h-3.5 w-3.5" /> {t.origin} &rarr; {t.destination}
              </div>
              <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {t.tripData?.tripTitle || `${t.origin} to ${t.destination}`}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                {t.tripData?.routeSummary}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}