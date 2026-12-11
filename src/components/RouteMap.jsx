import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { useTheme } from "../context/ThemeContext";

export default function RouteMap({ stops = [], selectedStop, onSelectStop }) {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef({});

  const validStops = stops.filter((s) => s.lat && s.lng);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [14.2798, 74.4439], // Honnavar / Karnataka scenic coast default
      zoom: 7,
      zoomControl: true,
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch tile theme automatically between Dark Matter and Light Positron
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      tileLayerRef.current.remove();
    }

    const tileUrl =
      theme === "dark"
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";

    tileLayerRef.current = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);
  }, [theme]);

  // Render numbered pins and emerald route polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const layerGroup = L.layerGroup().addTo(map);
    markersRef.current = {};

    if (validStops.length === 0) return () => layerGroup.remove();

    const latLngs = validStops.map((s) => [Number(s.lat), Number(s.lng)]);

    if (latLngs.length >= 2) {
      L.polyline(latLngs, {
        color: "#10b981",
        weight: 4,
        opacity: 0.9,
        dashArray: "8, 6",
      }).addTo(layerGroup);
    }

    validStops.forEach((stop, idx) => {
      const isSelected = selectedStop?.placeName === stop.placeName;
      const bg = isSelected ? "#06b6d4" : "#10b981";

      const icon = L.divIcon({
        className: "custom-scenic-pin",
        html: `<div style="
          width:30px;height:30px;border-radius:9999px;
          background:${bg};color:#07090e;font-weight:800;font-size:12px;
          display:flex;align-items:center;justify-content:center;
          border:2px solid #07090e;box-shadow:0 4px 14px rgba(16,185,129,0.55);
        ">${idx + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([Number(stop.lat), Number(stop.lng)], { icon })
        .addTo(layerGroup)
        .bindPopup(
          `<div style="font-family:Inter,sans-serif;min-width:170px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:#059669;">${stop.category || "Scenic Stop"}</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-top:2px;">${stop.placeName}</div>
            <div style="font-size:11px;color:#475569;margin-top:4px;">${stop.scenicTip || ""}</div>
          </div>`
        );

      marker.on("click", () => onSelectStop(stop));
      markersRef.current[stop.placeName] = marker;
    });

    const bounds = L.latLngBounds(latLngs);
    map.fitBounds(bounds, { padding: [50, 50] });

    return () => layerGroup.remove();
  }, [stops, selectedStop]);

  // Smoothly fly to clicked card and open popup
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedStop?.lat || !selectedStop?.lng) return;

    map.flyTo([Number(selectedStop.lat), Number(selectedStop.lng)], 13, {
      duration: 1.1,
    });

    const activeMarker = markersRef.current[selectedStop.placeName];
    if (activeMarker) {
      activeMarker.openPopup();
    }
  }, [selectedStop]);

  return React.createElement("div", {
    ref: containerRef,
    className:
      "h-[420px] w-full overflow-hidden rounded-3xl border border-slate-900/10 shadow-2xl dark:border-white/15 lg:h-[calc(100vh-120px)] z-10",
  });
}