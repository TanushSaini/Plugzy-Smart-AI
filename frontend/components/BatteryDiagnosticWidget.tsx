"use client";

import React, { useState } from "react";
import { Battery, Sparkles, Activity, ShieldCheck, Zap, ArrowRight, Gauge, Cpu } from "lucide-react";

export default function BatteryDiagnosticWidget() {
  const [soh, setSoh] = useState(98);
  const [chargingSpeed, setChargingSpeed] = useState(150);

  return (
    <section id="battery" className="py-24 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Intelligence Copy */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Cpu className="w-3.5 h-3.5" /> PREDICTIVE BATTERY INTELLIGENCE
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Extend EV Battery Life by <span className="gradient-text-emerald">up to 40%</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Plugzy&apos;s AI battery diagnostics continuously samples thermal feedback, charge cycle frequency, and cell voltage variance to adjust current delivery curves in real time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4">
              <div className="glass-panel p-5 rounded-2xl border border-white/10">
                <Battery className="w-6 h-6 text-emerald-400 mb-2" />
                <h4 className="text-base font-bold text-white">State of Health (SOH)</h4>
                <p className="text-xs text-slate-400 mt-1">Predictive wear degradation analysis to avoid premature cell replacement.</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/10">
                <Activity className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="text-base font-bold text-white">Dynamic Thermal Balance</h4>
                <p className="text-xs text-slate-400 mt-1">Modulates kW input when cell temperatures cross 38°C thresholds.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphism Interactive Control Console */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-8 rounded-3xl border border-white/15 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                    <Gauge className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">AI Charge Optimizer</h3>
                    <p className="text-xs font-mono text-slate-400">800V Architecture Diagnostic</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                  SOH: {soh}%
                </span>
              </div>

              {/* Slider Simulator */}
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-2">
                    <span>Target DC Fast Rate</span>
                    <span className="text-cyan-400 font-bold">{chargingSpeed} kW</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="350"
                    step="10"
                    value={chargingSpeed}
                    onChange={(e) => setChargingSpeed(Number(e.target.value))}
                    className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                    <span>50 kW (Eco)</span>
                    <span>150 kW (Balanced)</span>
                    <span>350 kW (HyperCharge)</span>
                  </div>
                </div>

                {/* AI Calculated Longevity Output */}
                <div className="p-5 rounded-2xl bg-slate-950/80 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Estimated Battery Degradation:</span>
                    <span className="text-emerald-400 font-bold">-0.02% per 100 cycles</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400">Recommended Charge Ceiling:</span>
                    <span className="text-slate-200 font-bold">85% (Daily Commute)</span>
                  </div>

                  <div className="h-px bg-white/10 my-2" />

                  <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>AI Guardian active: Prevents thermal throttling during 150kW boost.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
