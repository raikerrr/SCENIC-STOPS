import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { Compass, ArrowUpRight } from "lucide-react";
import { auth, db } from "../services/firebase";

export default function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }
      const q = query(collection(db, "trips"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      setTrips(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) {
    return <div className="py-20 text-center text-slate-500 dark:text-slate-400">Loading your saved routes...</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">My Saved Scenic Routes</h1>
      {trips.length === 0 ? (
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          No saved routes yet. <Link to="/create" className="text-emerald-600 underline dark:text-emerald-400">Plan your first route</Link>.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((t) => (
            <Link
              key={t.id}
              to={`/trip/${t.id}`}
              className="glass-card group rounded-3xl p-6 transition hover:border-emerald-500/50"
            >
              <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center gap-1 font-semibold">
                  <Compass className="h-3.5 w-3.5" /> {t.origin} &rarr; {t.destination}
                </span>
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{t.tripData?.tripTitle}</h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">{t.tripData?.routeSummary}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
