"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import StationFinder from "@/components/StationFinder";
import BatteryDiagnosticWidget from "@/components/BatteryDiagnosticWidget";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  const handleOpenAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 flex flex-col relative selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Fixed Sticky Glassmorphism Header */}
      <Navbar onOpenAuth={handleOpenAuth} />

      {/* Main Page Content */}
      <main className="flex-1">
        <Hero onOpenAuth={handleOpenAuth} />
        <Features />
        <StationFinder onOpenAuth={handleOpenAuth} />
        <BatteryDiagnosticWidget />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Auth Modal (Login / Sign Up connected to Spring Boot) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
}
