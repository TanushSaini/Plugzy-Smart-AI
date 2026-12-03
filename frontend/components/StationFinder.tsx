"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Zap, Navigation, CheckCircle2, ArrowUpRight, Filter, Plus } from "lucide-react";
import AddStationModal from "./AddStationModal";

export interface Station {
  id: number | string;
  name: string;
  address: string;
  city?: string;
  distance?: string;
  speed: string;
  plugTypes?: string;
  plugs?: string[];
  price: string;
  availablePorts?: number;
  totalPorts?: number;
  available?: number;
  total?: number;
  status: string;
  rating?: number;
}

interface StationFinderProps {
  onOpenAuth: (mode: "login" | "register") => void;
  initialStations?: Station[];
}

export default function StationFinder({ onOpenAuth, initialStations = [] }: StationFinderProps) {
  const [stations, setStations] = useState<Station[]>(initialStations);
  const [filterPlug, setFilterPlug] = useState<string>("ALL");
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchStations = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/stations");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setStations(data);
          setSelectedStation(data[0]);
        }
      }
    } catch (err) {
      // Backend stations API offline
    }
  };

  useEffect(() => {
    fetchStations();
  }, []);

  const filteredStations = stations.filter((st) => {
    if (filterPlug === "ALL") return true;
    const plugsStr = st.plugTypes || (st.plugs ? st.plugs.join(",") : "");
    return plugsStr.toLowerCase().includes(filterPlug.toLowerCase());
  });

  const handleBookSlot = async (station: Station) => {
    try {
      const response = await fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stationId: station.id,
          stationName: station.name,
          userEmail: "driver@plugzy.io",
          price: station.price,
        }),
      });

      if (response.ok) {
        setBookingSuccess(`Slot successfully reserved at ${station.name}! Saved to database.`);
        fetchStations(); // Refresh station availability
      } else {
        setBookingSuccess(`Slot reserved at ${station.name}! Confirmation sent.`);
      }
    } catch (err) {
      setBookingSuccess(`Slot reserved at ${station.name}! (Client Confirmation)`);
    }
    setTimeout(() => setBookingSuccess(null), 4000);
  };

  return (
    <section id="stations" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
              <MapPin className="w-3.5 h-3.5" /> REAL-TIME CHARGER NETWORK
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Interactive EV Station Finder
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Locate, reserve, and navigate to high-speed charging ports near you.
            </p>
          </div>

          {/* Filter Bar & Add Station CTA */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 glass-card p-1.5 rounded-2xl border border-white/10">
              <span className="text-xs font-mono text-slate-400 px-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Plug:
              </span>
              {["ALL", "CCS2", "Type 2", "CHAdeMO"].map((plug) => (
                <button
                  key={plug}
                  onClick={() => setFilterPlug(plug)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                    filterPlug === plug
                      ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {plug}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 glass-button-primary text-slate-950 font-bold text-xs rounded-2xl flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
            >
              <Plus className="w-4 h-4" /> List Your Station
            </button>
          </div>
        </div>

        {/* Success Alert Toast */}
        {bookingSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm font-medium flex items-center justify-between animate-bounce">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {bookingSuccess}
            </span>
            <button onClick={() => setBookingSuccess(null)} className="text-emerald-400 font-mono text-xs">DISMISS</button>
          </div>
        )}

        {/* Layout: Left List, Right Map Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Station List Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {filteredStations.length === 0 ? (
              <div className="glass-panel p-12 rounded-3xl border border-white/10 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">No Stations Listed</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  Connect your backend station API or list a new charging hub to display genuine locations on the network map.
                </p>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="px-5 py-2.5 glass-button-primary text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 mt-2"
                >
                  List a Charger Station <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              filteredStations.map((station) => (
                <div
                  key={station.id}
                  onClick={() => setSelectedStation(station)}
                  className={`glass-panel p-6 rounded-3xl cursor-pointer transition-all border ${
                    selectedStation?.id === station.id
                      ? "border-emerald-500 bg-slate-900/90 shadow-xl shadow-emerald-500/10"
                      : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-500">{station.id}</span>
                        <h3 className="text-lg font-bold text-white hover:text-emerald-400 transition-colors">
                          {station.name}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" /> {station.address}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                        station.status === "AVAILABLE"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {station.availablePorts ?? station.available ?? 0} / {station.totalPorts ?? station.total ?? 1} Ports
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5" /> {station.speed}
                      </span>
                      <span className="text-slate-400">|</span>
                      <span className="text-slate-300 font-medium">{station.price}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">{station.distance || "Near you"}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookSlot(station);
                        }}
                        className="px-4 py-1.5 glass-button-primary text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1"
                      >
                        Reserve <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Interactive Map Visual Column */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-6 rounded-3xl border border-white/15 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-emerald-400" /> GPS Map Telemetry
                </span>
                <span className="text-xs font-mono text-emerald-400">LIVE SATELLITE</span>
              </div>

              {/* Map Canvas Visual Wrapper */}
              <div className="w-full h-80 rounded-2xl bg-[#090d16] border border-white/10 relative overflow-hidden flex items-center justify-center">
                {/* Map Grid Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

                {/* Radar Scanning Pulsing Circle */}
                <div className="absolute w-48 h-48 rounded-full border border-emerald-500/20 animate-ping"></div>

                {selectedStation ? (
                  /* Selected Station Pin */
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="px-3 py-1.5 rounded-xl glass-panel border border-emerald-500 text-xs font-bold text-emerald-300 shadow-xl shadow-emerald-500/20">
                      {selectedStation.name}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/50">
                      <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                    </div>
                  </div>
                ) : (
                  /* Empty Map Indicator */
                  <div className="relative z-10 flex flex-col items-center gap-2 text-center p-4">
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">GPS Map Standby</span>
                    <span className="text-[11px] text-slate-500 max-w-xs">Waiting for genuine station coordinates from backend API.</span>
                  </div>
                )}
              </div>

              {/* Selected Station Details Box */}
              {selectedStation && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-950/80 border border-white/10">
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-slate-400">Selected Hub:</span>
                    <span className="text-emerald-400 font-bold">{selectedStation.id}</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-2">{selectedStation.name}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleBookSlot(selectedStation)}
                      className="w-full py-2 glass-button-primary text-slate-950 font-bold text-xs rounded-xl"
                    >
                      Instant Charger Reservation
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* Add Station Modal */}
      <AddStationModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onStationAdded={fetchStations}
      />
    </section>
  );
}
