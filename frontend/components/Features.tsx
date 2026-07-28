"use client";

import React from "react";
import { Cpu, Zap, Route, ShieldCheck, DollarSign, Battery, Layers, CheckCircle2 } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "AI Route & Pricing Engine",
      description: "Predicts dynamic electricity tariffs, traffic congestion, and station queue wait times in real time.",
      color: "from-emerald-500 to-teal-400",
      badge: "AI Optimization"
    },
    {
      icon: Zap,
      title: "Real-Time Station Status",
      description: "Instant WebSocket telemetry streaming connector speed, availability, and port compatibility across high-speed charging networks.",
      color: "from-teal-400 to-cyan-500",
      badge: "Live Telemetry"
    },
    {
      icon: DollarSign,
      title: "Peer-to-Peer Charger Host",
      description: "Monetize your residential wallbox or commercial charger. Set custom availability hours and earn passive income effortlessly.",
      color: "from-cyan-500 to-blue-500",
      badge: "P2P Marketplace"
    },
    {
      icon: Battery,
      title: "Cell Health Intelligence",
      description: "Monitors internal resistance and thermal degradation curves to recommend optimal charge rates and preserve long-term battery life.",
      color: "from-emerald-400 to-lime-400",
      badge: "Battery Guardian"
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Platform Security",
      description: "Enterprise-grade encrypted token authentication, role-based access control, and ISO 27001 compliant infrastructure.",
      color: "from-purple-500 to-indigo-500",
      badge: "Bank-Grade Security"
    },
    {
      icon: Route,
      title: "Multi-Stop Trip Planner",
      description: "Input your starting point and destination. Plugzy plans optimal charging stops based on your EV model's actual range.",
      color: "from-amber-400 to-emerald-500",
      badge: "Navigation Suite"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-slate-950/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border border-cyan-500/30 text-cyan-400 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" /> PLATFORM CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineered for the <span className="gradient-text-cyber">Electric Era</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive ecosystem connecting EV drivers, residential charger hosts, and commercial grid operators.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="glass-card p-8 rounded-3xl relative group overflow-hidden flex flex-col justify-between"
              >
                {/* Glow Backdrop Effect on Hover */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 pointer-events-none`}></div>

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} p-[1px]`}>
                      <div className="w-full h-full bg-[#0b101c] rounded-[15px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-slate-300 group-hover:text-emerald-400 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Integrated Service
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
