"use client";

import React, { useState } from "react";
import { X, Zap, MapPin, DollarSign, Plus, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface AddStationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStationAdded: () => void;
}

export default function AddStationModal({ isOpen, onClose, onStationAdded }: AddStationModalProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Bangalore");
  const [speed, setSpeed] = useState("22 kW AC Ultra");
  const [plugTypes, setPlugTypes] = useState("Type 2");
  const [price, setPrice] = useState("₹15 / kWh");
  const [totalPorts, setTotalPorts] = useState(1);
  const [ownerEmail, setOwnerEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("http://localhost:8080/api/stations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          address,
          city,
          distance: "0.5 km",
          speed,
          plugTypes,
          price,
          availablePorts: Number(totalPorts),
          totalPorts: Number(totalPorts),
          status: "AVAILABLE",
          rating: 5.0,
          ownerEmail: ownerEmail || "host@plugzy.io",
        }),
      });

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Charger station registered successfully in database!",
        });
        setTimeout(() => {
          onStationAdded();
          onClose();
        }, 1500);
      } else {
        setMessage({
          type: "error",
          text: "Failed to register station. Please try again.",
        });
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: "Unable to connect to backend server.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-panel p-8 rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl glass-card text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-[1px]">
            <div className="w-full h-full bg-[#080d1a] rounded-[15px] flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-2">
            List Your EV Charger Station
          </h2>
          <p className="text-xs text-slate-400">
            Monetize your home wallbox or register a commercial station port.
          </p>
        </div>

        {message && (
          <div
            className={`mb-6 p-4 rounded-2xl text-xs font-medium flex items-start gap-2.5 border ${
              message.type === "success"
                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                : "bg-rose-500/15 border-rose-500/40 text-rose-300"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Station Name</label>
            <input
              type="text"
              required
              placeholder="e.g. GreenGrid P2P Home Charger"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Address Location</label>
              <input
                type="text"
                required
                placeholder="e.g. Villa 42, Sector 5"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">City</label>
              <input
                type="text"
                required
                placeholder="Bangalore"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Charging Speed</label>
              <select
                value={speed}
                onChange={(e) => setSpeed(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm bg-slate-900"
              >
                <option value="22 kW AC Ultra">22 kW AC Ultra</option>
                <option value="50 kW DC Fast">50 kW DC Fast</option>
                <option value="150 kW DC Fast">150 kW DC Fast</option>
                <option value="180 kW Ultra DC">180 kW Ultra DC</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Plug Type</label>
              <select
                value={plugTypes}
                onChange={(e) => setPlugTypes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm bg-slate-900"
              >
                <option value="Type 2">Type 2</option>
                <option value="CCS2">CCS2</option>
                <option value="CCS2, Type 2">CCS2, Type 2</option>
                <option value="CHAdeMO">CHAdeMO</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Rate Pricing</label>
              <input
                type="text"
                required
                placeholder="₹15 / kWh"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Total Ports</label>
              <input
                type="number"
                min="1"
                max="20"
                required
                value={totalPorts}
                onChange={(e) => setTotalPorts(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Host Owner Email</label>
            <input
              type="email"
              required
              placeholder="host@plugzy.io"
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 glass-button-primary text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 mt-6"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Registering Station...
              </>
            ) : (
              <>
                List Station on Network <Plus className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
