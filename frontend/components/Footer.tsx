"use client";

import React from "react";
import Link from "next/link";
import { Zap, Shield, Heart } from "lucide-react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">

          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-[1px]">
                <div className="w-full h-full bg-[#080d1a] rounded-[11px] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">PLUGZY</span>
            </Link>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Enterprise EV charging network and peer-to-peer energy marketplace. Connecting EV drivers to high-speed charging infrastructure with predictive battery telemetry and route optimization.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/TanushSaini"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-500/50 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/tanush-saini-"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-500/50 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Marketplace Solutions Column */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-4">Marketplace</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-medium">
              <li><a href="#features" className="hover:text-emerald-400 transition-colors">Smart Route Planning</a></li>
              <li><a href="#stations" className="hover:text-emerald-400 transition-colors">Station Finder Network</a></li>
              <li><a href="#battery" className="hover:text-emerald-400 transition-colors">Battery SOH Intelligence</a></li>
              <li><a href="#stations" className="hover:text-emerald-400 transition-colors">Host Charger Monetization</a></li>
            </ul>
          </div>

          {/* Infrastructure & Security Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-4">Enterprise Standards</h4>
            <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-2.5 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Network Uptime:</span>
                <span className="text-emerald-400 font-bold font-mono">99.9% Guaranteed</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Protocol Standards:</span>
                <span className="text-cyan-400 font-bold font-mono">OCPP 2.0.1 / ISO 15118</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Data Security:</span>
                <span className="text-teal-400 font-bold font-mono">ISO 27001 / TLS 1.3</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Load Balancing:</span>
                <span className="text-purple-400 font-bold font-mono">Dynamic AI Smart Grid</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div>© {new Date().getFullYear()} Plugzy Inc. Designed & Built by Tanush Saini. All rights reserved.</div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Enterprise EV Charging & Smart Energy Marketplace</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
