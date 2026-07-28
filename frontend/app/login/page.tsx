"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Zap, ArrowLeft, Mail, Lock, User, CheckCircle2, AlertCircle, Loader2, ShieldCheck, Activity } from "lucide-react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  
  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("DRIVER");

  // Feedback State
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (mode === "register") {
      try {
        const response = await fetch("http://localhost:8080/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName,
            email,
            password,
            role,
          }),
        });

        if (response.ok) {
          setMessage({
            type: "success",
            text: "Account created successfully! Please sign in with your credentials.",
          });
          setTimeout(() => {
            setMode("login");
            setMessage({ type: "success", text: "Please sign in with your credentials." });
          }, 1800);
        } else {
          const errText = await response.text();
          setMessage({
            type: "error",
            text: errText || "Failed to create account. Please verify your details.",
          });
        }
      } catch (err: any) {
        setMessage({
          type: "error",
          text: "Unable to connect to authentication server. Please check your network or backend connection.",
        });
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const response = await fetch("http://localhost:8080/api/users");
        if (response.ok) {
          const users = await response.json();
          const found = users.find((u: any) => u.email === email);

          if (found) {
            setMessage({
              type: "success",
              text: `Welcome back, ${found.fullName}!`,
            });
          } else {
            setMessage({
              type: "error",
              text: "Invalid email or password. Please check your credentials.",
            });
          }
        } else {
          setMessage({
            type: "error",
            text: "Authentication server returned an error. Please try again.",
          });
        }
      } catch (err) {
        setMessage({
          type: "error",
          text: "Unable to connect to authentication server. Please verify the backend is running and try again.",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <main className="min-h-screen bg-[#05070d] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Background Ambient Glow Lights */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-[160px] pointer-events-none animate-glow"></div>
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Top Left Back Home Link */}
      <Link
        href="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-xs font-mono text-slate-300 hover:text-white border border-white/10 hover:border-emerald-500/40 transition-all"
      >
        <ArrowLeft className="w-4 h-4 text-emerald-400" /> Back to Plugzy Home
      </Link>

      {/* Main Glassmorphism Auth Card */}
      <div className="w-full max-w-lg glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 shadow-2xl relative z-10 my-12">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-[1px] shadow-lg shadow-emerald-500/30">
              <div className="w-full h-full bg-[#080d1a] rounded-[15px] flex items-center justify-center">
                <Zap className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
              </div>
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">PLUGZY</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
            {mode === "login" ? "Sign In to Plugzy" : "Create Account"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm">
            {mode === "login"
              ? "Access AI route optimization, live station booking, and vehicle battery telemetry."
              : "Register as an EV Driver or monetize your home charger as a Host."}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-slate-950/70 p-1.5 rounded-2xl border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => { setMode("login"); setMessage(null); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === "login"
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode("register"); setMessage(null); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === "register"
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Notification Message */}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === "register" && (
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Tanush Saini"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="driver@plugzy.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Select Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("DRIVER")}
                  className={`py-3 px-4 rounded-xl border text-xs font-mono font-bold transition-all ${
                    role === "DRIVER"
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10"
                      : "bg-slate-950/40 border-white/10 text-slate-400"
                  }`}
                >
                  ⚡ EV Driver
                </button>
                <button
                  type="button"
                  onClick={() => setRole("STATION_OWNER")}
                  className={`py-3 px-4 rounded-xl border text-xs font-mono font-bold transition-all ${
                    role === "STATION_OWNER"
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/10"
                      : "bg-slate-950/40 border-white/10 text-slate-400"
                  }`}
                >
                  🔌 Charger Host
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 glass-button-primary text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 mt-6 shadow-xl shadow-emerald-500/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Authenticating...
              </>
            ) : mode === "login" ? (
              "Sign In to Account"
            ) : (
              "Complete Registration"
            )}
          </button>
        </form>

        {/* Footer info tag */}
        <div className="mt-8 pt-4 border-t border-white/10 text-center">
          <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Enterprise End-to-End Encryption & Security
          </span>
        </div>

      </div>
    </main>
  );
}
