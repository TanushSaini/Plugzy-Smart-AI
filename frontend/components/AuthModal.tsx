"use client";

import React, { useState } from "react";
import { Zap, X, Mail, Lock, User, Shield, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
}

export default function AuthModal({ isOpen, onClose, initialMode = "login" }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  
  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("DRIVER");

  // Feedback State
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (!isOpen) return null;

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
            text: errText || "Failed to create account. Please check your details.",
          });
        }
      } catch (err: any) {
        setMessage({
          type: "error",
          text: "Unable to connect to authentication server. Please verify your connection and try again.",
        });
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const response = await fetch("http://localhost:8080/api/users/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
          const authData = await response.json();
          if (authData.token) {
            localStorage.setItem("plugzy_token", authData.token);
            localStorage.setItem("plugzy_user", JSON.stringify(authData));
          }
          setMessage({
            type: "success",
            text: `Welcome back, ${authData.fullName || authData.email}! JWT Authenticated successfully.`,
          });
          setTimeout(() => onClose(), 1500);
        } else {
          const errText = await response.text();
          setMessage({
            type: "error",
            text: errText || "Invalid email or password. Please check your credentials.",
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Outer Glow Halo */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Main Glassmorphism Modal Card */}
      <div className="relative w-full max-w-md glass-panel p-8 rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl glass-card text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Brand Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 p-[1px] shadow-lg shadow-emerald-500/30">
            <div className="w-full h-full bg-[#080d1a] rounded-[15px] flex items-center justify-center">
              <Zap className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-2">
            {mode === "login" ? "Welcome Back to Plugzy" : "Create Plugzy Account"}
          </h2>
          <p className="text-xs text-slate-400">
            {mode === "login"
              ? "Access your EV charging dashboard & vehicle telemetry"
              : "Join drivers & charger hosts on the network"}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-slate-950/60 p-1 rounded-2xl border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => { setMode("login"); setMessage(null); }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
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
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === "register"
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        {/* Response Notification Banner */}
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

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === "register" && (
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Tanush Saini"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="driver@plugzy.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("DRIVER")}
                  className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                    role === "DRIVER"
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                      : "bg-slate-950/40 border-white/10 text-slate-400"
                  }`}
                >
                  ⚡ EV Driver
                </button>
                <button
                  type="button"
                  onClick={() => setRole("STATION_OWNER")}
                  className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold transition-all ${
                    role === "STATION_OWNER"
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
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
            className="w-full py-3 glass-button-primary text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 mt-6"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Processing...
              </>
            ) : mode === "login" ? (
              <>
                Sign In to Plugzy <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                Create Account <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

        {/* Security & Privacy Assurance */}
        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            256-Bit Encrypted & ISO 27001 Certified Network
          </span>
        </div>

      </div>
    </div>
  );
}
