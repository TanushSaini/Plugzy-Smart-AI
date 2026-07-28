"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, ShieldCheck, MapPin, Cpu, ArrowRight, UserCheck, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenAuth: (mode: "login" | "register") => void;
}

export default function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check Spring Boot Backend health on mount
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Verify Spring Boot REST API status
    fetch("http://localhost:8080/api/users")
      .then((res) => {
        if (res.ok) setApiStatus("online");
        else setApiStatus("offline");
      })
      .catch(() => setApiStatus("offline"));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#07090e]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-[1px] shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#090d16] rounded-[11px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-400 fill-emerald-400/20 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              PLUGZY <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono font-normal">ENTERPRISE</span>
            </span>
            <span className="text-[10px] text-slate-400 tracking-wider font-mono">SMART EV NETWORK</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-card px-4 py-1.5 rounded-full border border-white/10">
          <a href="#features" className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-white/5">
            Features
          </a>
          <a href="#stations" className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-white/5">
            EV Map
          </a>
          <a href="#battery" className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-white/5">
            Battery Intelligence
          </a>
          <a href="#pricing" className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-white/5">
            P2P Hosting
          </a>
        </nav>

        {/* Right Status Indicator & Auth Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Network Operational Telemetry Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Network: Operational</span>
          </div>

          <button
            onClick={() => onOpenAuth("login")}
            className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors glass-button-secondary rounded-xl"
          >
            Sign In
          </button>

          <button
            onClick={() => onOpenAuth("register")}
            className="px-5 py-2 text-sm font-semibold text-slate-950 glass-button-primary rounded-xl flex items-center gap-2 font-bold"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl glass-card text-slate-300"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-white/10 px-6 py-6 mt-3 flex flex-col gap-4">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 text-lg font-medium">Features</a>
          <a href="#stations" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 text-lg font-medium">EV Station Map</a>
          <a href="#battery" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 text-lg font-medium">AI Battery Tech</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-slate-200 text-lg font-medium">P2P Host Charger</a>
          <div className="h-px bg-white/10 my-2" />
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenAuth("login"); }}
            className="w-full py-3 glass-button-secondary rounded-xl text-white text-center font-medium"
          >
            Sign In
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenAuth("register"); }}
            className="w-full py-3 glass-button-primary rounded-xl text-slate-950 text-center font-bold"
          >
            Create Account
          </button>
        </div>
      )}
    </header>
  );
}
