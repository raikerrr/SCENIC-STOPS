import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import { Share2, Clock, Navigation, Compass, Sparkles, Check, Hotel } from "lucide-react";
import { db } from "../services/firebase";
import RouteMap from "../components/RouteMap";

export default function ViewTrip() {
  const { tripId } = useParams();
  const [tripDoc, setTripDoc] = useState(null);
  const [selectedStop, setSelectedStop] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchTrip() {
      const snap = await getDoc(doc(db, "trips", tripId));
      if (snap.exists()) {
        setTripDoc(snap.data());
      }
    }
    fetchTrip();
  }, [tripId]);

  if (!tripDoc) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-slate-500 dark:text-slate-400">
        Loading scenic route...
      </div>
    );
  }

  const { tripData, origin, destination } = tripDoc;
  const allStops = tripData.itinerary?.flatMap((day) => day.stops || []) || [];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Compass className="h-4 w-4" /> {origin} &rarr; {destination} ({tripData.totalDistanceKm})
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">{tripData.tripTitle}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tripData.routeSummary}</p>
        </div>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
        >
          {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          {copied ? "Link Copied!" : "Share Route"}
        </button>
      </div>

      {tripData.hotels?.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Hotel className="h-5 w-5 text-cyan-600 dark:text-cyan-400" /> Recommended Stays
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {tripData.hotels.map((hotel, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-300">
                  <span>{hotel.pricePerNight}</span>
                  <span>Rating: {hotel.rating}</span>
                </div>
                <h3 className="mt-1.5 font-bold text-slate-900 dark:text-white">{hotel.name}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{hotel.address}</p>
                <p className="mt-2 text-xs text-cyan-700 dark:text-cyan-300">{hotel.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          {tripData.itinerary?.map((day) => (
            <div key={day.day} className="space-y-4">
              <div className="sticky top-20 z-20 rounded-2xl border border-slate-900/10 bg-white/85 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-obsidian/85">
                <h2 className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                  Day {day.day} &bull; <span className="text-slate-900 dark:text-white">{day.routeSegment}</span>
                </h2>
              </div>

              {day.stops?.map((stop, index) => {
                const isSelected = selectedStop?.placeName === stop.placeName;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedStop(stop)}
                    className={`glass-card cursor-pointer rounded-2xl p-5 transition-all ${
                      isSelected ? "border-cyan-500 ring-2 ring-cyan-500/30" : "hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
                        Stop #{stop.stopNumber} &bull; {stop.category}
                      </span>
                      <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5" /> {stop.time}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">{stop.placeName}</h3>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{stop.description}</p>

                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-900/5 p-3 text-xs text-cyan-800 dark:bg-white/5 dark:text-cyan-300">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{stop.scenicTip} ({stop.detourMinutes})</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Entry: {stop.ticketPricing}</span>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${stop.lat},${stop.lng}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        <Navigation className="h-3.5 w-3.5" /> Navigate
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="lg:col-span-6">
          <div className="sticky top-24">
            <RouteMap
              stops={allStops}
              selectedStop={selectedStop}
              onSelectStop={setSelectedStop}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
