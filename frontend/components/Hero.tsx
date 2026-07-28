"use client";

import React, { useState } from "react";
import { Zap, MapPin, Sparkles, Navigation, ShieldCheck, BatteryCharging, ArrowRight, Gauge, Activity } from "lucide-react";

interface HeroProps {
  onOpenAuth: (mode: "login" | "register") => void;
}

export default function Hero({ onOpenAuth }: HeroProps) {
  const [searchLocation, setSearchLocation] = useState("");
  const [activePlugFilter, setActivePlugFilter] = useState("CCS2");

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background Ambient Glow Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none animate-glow"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NEXT-GEN EV CHARGING & ENERGY MARKETPLACE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Smart EV Charging, <br />
              <span className="gradient-text-emerald">Optimized by AI.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Connect seamlessly to high-speed EV charging stations or monetize your home charger. Plugzy dynamically predicts charger availability, optimizes trip routes, and prolongs battery health.
            </p>

            {/* Interactive Glassmorphism Search Bar */}
            <div className="w-full max-w-xl glass-panel p-2.5 rounded-2xl border border-white/15 shadow-2xl flex flex-col sm:flex-row items-center gap-2">
              <div className="flex-1 flex items-center gap-3 px-3 py-2 w-full">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter city, highway, or station ID..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="bg-transparent border-none text-white text-sm focus:outline-none w-full placeholder:text-slate-500"
                />
              </div>

              {/* Plug Type Filter Quick Select */}
              <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-white/10 w-full sm:w-auto justify-center">
                {["CCS2", "Type 2", "CHAdeMO"].map((plug) => (
                  <button
                    key={plug}
                    onClick={() => setActivePlugFilter(plug)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                      activePlugFilter === plug
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {plug}
                  </button>
                ))}
              </div>

              <button
                onClick={() => onOpenAuth("register")}
                className="w-full sm:w-auto px-6 py-3 glass-button-primary text-slate-950 font-bold text-sm rounded-xl shrink-0 flex items-center justify-center gap-2"
              >
                Find Chargers
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="pt-4 grid grid-cols-3 gap-6 sm:gap-10 border-t border-white/10 w-full max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">99.4%</div>
                <div className="text-xs text-slate-400 font-mono uppercase mt-0.5">Uptime Rating</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">150 kW</div>
                <div className="text-xs text-slate-400 font-mono uppercase mt-0.5">Ultra Fast DC</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-cyan-400">&lt; 15 min</div>
                <div className="text-xs text-slate-400 font-mono uppercase mt-0.5">Avg Charge Time</div>
              </div>
            </div>

          </div>

          {/* Right Column: Floating Interactive Glassmorphism Widget */}
          <div className="lg:col-span-5 relative">
            
            {/* Outer Glow Halo */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-2xl -z-10"></div>

            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 relative overflow-hidden">
              
              {/* Top Card Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <BatteryCharging className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Vehicle Sync Telemetry</h3>
                    <p className="text-xs text-slate-400 font-mono">Tesla Model 3 • Connected</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono">
                  <Activity className="w-3.5 h-3.5 animate-pulse" /> Live
                </span>
              </div>

              {/* Battery Level Visual Gauge */}
              <div className="py-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300 font-medium">State of Charge (SoC)</span>
                  <span className="text-2xl font-black text-emerald-400 font-mono">84%</span>
                </div>
                <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/10">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full w-[84%] shadow-sm shadow-emerald-500"></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>Range: 342 km</span>
                  <span>Battery Temp: 28°C (Optimal)</span>
                </div>
              </div>

              {/* AI Prediction Box */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-emerald-500/20 flex items-start gap-3">
                <Gauge className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">AI Route Recommendation</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Charge recommended at <span className="text-emerald-400 font-semibold">Supercharger Station #4</span> in 45 km to maintain 98% SOH longevity.
                  </p>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="mt-6 pt-4 border-t border-white/10 flex gap-3">
                <button
                  onClick={() => onOpenAuth("login")}
                  className="flex-1 py-2.5 glass-button-secondary text-xs font-bold text-white rounded-xl flex items-center justify-center gap-1.5"
                >
                  Dashboard Access
                </button>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="flex-1 py-2.5 glass-button-primary text-xs font-bold text-slate-950 rounded-xl flex items-center justify-center gap-1.5"
                >
                  Reserve Slot <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
