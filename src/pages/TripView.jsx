import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";
import { Share2, Check, Navigation, Clock, Ticket, Hotel, Star, Sparkles } from "lucide-react";
import { db } from "../services/firebase";
import RouteMap from "../components/RouteMap";

export default function TripView() {
  const { tripId } = useParams();
  const location = useLocation();
  const [trip, setTrip] = useState(location.state?.tripRecord || null);
  const [selectedStop, setSelectedStop] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(!location.state?.tripRecord);

  useEffect(() => {
    async function loadTrip() {
      if (location.state?.tripRecord) {
        setTrip(location.state.tripRecord);
        setLoading(false);
        return;
      }

      if (tripId?.startsWith("local-")) {
        const cached = localStorage.getItem(`scenic_trip_${tripId}`);
        if (cached) setTrip(JSON.parse(cached));
        setLoading(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, "trips", tripId));
        if (snap.exists()) setTrip(snap.data());
      } catch (err) {
        console.error("Failed to load trip:", err);
      } finally {
        setLoading(false);
      }
    }
    loadTrip();
  }, [tripId, location.state]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-600 dark:text-slate-400">
        Loading your scenic corridor...
      </div>
    );
  }

  if (!trip?.tripData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-600 dark:text-slate-400">
        Route not found. Try generating a new scenic route from the home page.
      </div>
    );
  }

  const { tripData } = trip;
  const allStops = (tripData.itinerary || []).flatMap((day) => day.stops || []);

  return (
    <div className="cinematic-grid mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header Glass Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> {trip.origin} &rarr; {trip.destination}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {tripData.tripTitle}
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
            {tripData.routeSummary}
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span className="rounded-lg bg-slate-900/5 px-3 py-1.5 dark:bg-white/5">
              Distance: {tripData.totalDistanceKm}
            </span>
            <span className="rounded-lg bg-slate-900/5 px-3 py-1.5 dark:bg-white/5">
              Est. Budget: {tripData.estimatedTotalCost}
            </span>
            <span className="rounded-lg bg-slate-900/5 px-3 py-1.5 dark:bg-white/5">
              {allStops.length} Scenic Stops Mapped
            </span>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-xs font-extrabold text-obsidian shadow-lg shadow-emerald-500/20 transition hover:scale-105"
        >
          {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          {copied ? "Link Copied!" : "Share Route"}
        </button>
      </motion.div>

      {/* Split Layout: Left Itinerary Cards + Right Sticky Live Map */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          {(tripData.itinerary || []).map((dayBlock) => (
            <div key={dayBlock.day} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                  Day {dayBlock.day}: {dayBlock.routeSegment}
                </h2>
              </div>

              {(dayBlock.stops || []).map((stop, idx) => {
                const isSelected = selectedStop?.placeName === stop.placeName;
                return (
                  <motion.div
                    key={`${stop.placeName}-${idx}`}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedStop(stop)}
                    className={`glass-card cursor-pointer rounded-2xl p-5 transition-all ${
                      isSelected
                        ? "ring-2 ring-cyan-400 shadow-cyan-500/20"
                        : "hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                          Stop #{stop.stopNumber || idx + 1} &bull; {stop.category}
                        </span>
                        <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                          {stop.placeName}
                        </h3>
                      </div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${stop.placeName} ${stop.lat},${stop.lng}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-900/10 bg-white/70 px-3 py-1.5 text-xs font-bold text-cyan-700 transition hover:bg-cyan-500 hover:text-obsidian dark:border-white/10 dark:bg-white/5 dark:text-cyan-300"
                      >
                        <Navigation className="h-3.5 w-3.5" /> Navigate
                      </a>
                    </div>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {stop.description}
                    </p>

                    <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-900 dark:text-emerald-200">
                      <strong>Scenic Tip:</strong> {stop.scenicTip}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-emerald-500" /> {stop.time} ({stop.detourMinutes})
                      </span>
                      <span className="flex items-center gap-1">
                        <Ticket className="h-3.5 w-3.5 text-cyan-500" /> {stop.ticketPricing}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}

          {/* Recommended Stays */}
          {tripData.hotels?.length > 0 && (
            <div className="space-y-4 pt-4">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
                <Hotel className="h-5 w-5 text-cyan-500" /> Curated Scenic Stays
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {tripData.hotels.map((hotel) => (
                  <div key={hotel.name} className="glass-card rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 dark:text-white">{hotel.name}</h3>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-amber-500" /> {hotel.rating}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hotel.address}</p>
                    <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-300">{hotel.highlight}</p>
                    <p className="mt-2 text-sm font-extrabold text-cyan-600 dark:text-cyan-400">
                      {hotel.pricePerNight} / night
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Interactive Leaflet Map */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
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