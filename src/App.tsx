/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Map, 
  Share2, 
  TrendingUp, 
  Lock, 
  Brain, 
  Activity, 
  Clock, 
  AlertOctagon, 
  AlertTriangle,
  ChevronRight,
  Database,
  UserCheck,
  FileText,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import TacticalMap from "./components/TacticalMap";
import NetworkExplorer from "./components/NetworkExplorer";
import PredictiveAnalytics from "./components/PredictiveAnalytics";
import SecureVault from "./components/SecureVault";
import AIReportGenerator from "./components/AIReportGenerator";
import AssuranceConsole from "./components/AssuranceConsole";

import { IncidentRecord, karnatakaDistricts, mockIncidents } from "./types";

type ActiveTab = "map" | "networks" | "predictions" | "vault" | "copilot" | "assurance";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("map");
  const [selectedIncident, setSelectedIncident] = useState<IncidentRecord | null>(null);
  
  // Flashing night-shift digital clock state
  const [currentTime, setCurrentTime] = useState<string>("02:59:02");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour12: false }));
    }, 1000);

    // Keyboard shortcuts for accessible tab navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        if (e.key === "1") { e.preventDefault(); setActiveTab("map"); }
        else if (e.key === "2") { e.preventDefault(); setActiveTab("networks"); }
        else if (e.key === "3") { e.preventDefault(); setActiveTab("predictions"); }
        else if (e.key === "4") { e.preventDefault(); setActiveTab("vault"); }
        else if (e.key === "5") { e.preventDefault(); setActiveTab("copilot"); }
        else if (e.key === "6") { e.preventDefault(); setActiveTab("assurance"); }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Calculate live global intelligence metrics
  const totalCases = karnatakaDistricts.reduce((sum, d) => sum + d.totalActiveCases, 0);
  const criticalZonesCount = karnatakaDistricts.filter(d => d.riskScore >= 75).length;
  const unresolvedHighRiskCount = mockIncidents.filter(i => i.status !== "Resolved" && i.riskScore >= 80).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30 selection:text-slate-100 antialiased" id="ksp-analytical-root">
      
      {/* 1. TACTICAL COMMAND HEADER */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 backdrop-blur shadow-md" id="master-console-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Platform Name */}
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 bg-sky-950 border border-sky-800 rounded-lg flex-shrink-0 flex items-center justify-center animate-pulse">
              <Shield className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-mono tracking-widest font-bold text-sky-400 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-900/50 uppercase">
                  State SCRB Network
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              </div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-100 uppercase">
                Karnataka State Police <span className="text-slate-400 font-medium">Crime Intelligence & Analytics</span>
              </h1>
            </div>
          </div>

          {/* Real-time Night Shift Indicators & Clock */}
          <div className="flex flex-wrap items-center gap-3.5 text-xs">
            {/* Flashing Clock */}
            <div className="bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-md flex items-center space-x-2.5 font-mono shadow-inner">
              <Clock className="w-4 h-4 text-sky-400" />
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 uppercase tracking-wider leading-none">Night Shift Watch</span>
                <span className="text-slate-200 font-bold tracking-wider mt-0.5">{currentTime} IST</span>
              </div>
            </div>

            {/* Ingress status */}
            <div className="hidden sm:flex bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-md items-center space-x-2 font-mono">
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 uppercase leading-none">Core Ingress</span>
                <span className="text-emerald-400 font-bold mt-0.5">ONLINE (3000)</span>
              </div>
            </div>

            {/* Cryptographic Key Seals */}
            <div className="hidden md:flex bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-md items-center space-x-2 font-mono">
              <Lock className="w-4 h-4 text-purple-400" />
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 uppercase leading-none">Symmetric Core</span>
                <span className="text-purple-400 font-bold mt-0.5">SEALED (AES)</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* 2. REAL-TIME STATS TICKER BAR */}
      <section className="bg-slate-950 border-b border-slate-900 py-2" id="tactical-live-ticker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
          <div className="flex items-center space-x-2">
            <span className="text-slate-500">Active Cases State-wide:</span>
            <strong className="text-slate-200 font-bold">{totalCases}</strong>
          </div>
          <div className="flex items-center space-x-2 border-l border-slate-900 pl-4">
            <span className="text-rose-400">Critical Risk Districts:</span>
            <strong className="text-rose-500 font-bold">{criticalZonesCount}</strong>
          </div>
          <div className="flex items-center space-x-2 border-l border-slate-900 pl-4">
            <span className="text-amber-400">High Threat Dispatches:</span>
            <strong className="text-amber-500 font-bold">{unresolvedHighRiskCount}</strong>
          </div>
          <div className="hidden md:flex items-center space-x-2 border-l border-slate-900 pl-4">
            <span className="text-sky-400">Node Cluster Connections:</span>
            <strong className="text-sky-500 font-bold">12 Peer Nodes</strong>
          </div>
        </div>
      </section>

      {/* 3. TACTICAL SWITCHBOARD NAVIGATION */}
      <nav className="bg-slate-900/60 border-b border-slate-900 py-3 backdrop-blur" id="master-switchboard-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto pb-1 sm:pb-0 space-x-2 scrollbar-none" id="switchboard-tabs-wrapper">
            
            <button
              id="tab-btn-map"
              onClick={() => setActiveTab("map")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "map"
                  ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <Map className="w-4 h-4" />
              <span>TACTICAL HOTSPOT MAP</span>
            </button>

            <button
              id="tab-btn-networks"
              onClick={() => setActiveTab("networks")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "networks"
                  ? "bg-rose-500 text-slate-950 border-rose-400 shadow-md shadow-rose-500/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <Share2 className="w-4 h-4" />
              <span>LINK ANALYSIS CHART</span>
            </button>

            <button
              id="tab-btn-predictions"
              onClick={() => setActiveTab("predictions")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "predictions"
                  ? "bg-purple-500 text-slate-950 border-purple-400 shadow-md shadow-purple-500/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>PREDICTIVE COGNITION</span>
            </button>

            <button
              id="tab-btn-vault"
              onClick={() => setActiveTab("vault")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "vault"
                  ? "bg-purple-600 text-slate-950 border-purple-500 shadow-md shadow-purple-600/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>SECURE SYMMETRIC VAULT</span>
            </button>

            <button
              id="tab-btn-copilot"
              onClick={() => setActiveTab("copilot")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "copilot"
                  ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>AI CO-PILOT TERMINAL</span>
            </button>

            <button
              id="tab-btn-assurance"
              onClick={() => setActiveTab("assurance")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all border flex-shrink-0 cursor-pointer ${
                activeTab === "assurance"
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/10 font-bold"
                  : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>ASSURANCE & ANALYTICS GATEWAY</span>
            </button>

          </div>
        </div>
      </nav>

      {/* 4. MAIN CONTENT VIEWPORT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6" id="master-tab-viewports">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full"
          >
            {activeTab === "map" && <TacticalMap onSelectIncident={(i) => setSelectedIncident(i)} />}
            {activeTab === "networks" && <NetworkExplorer />}
            {activeTab === "predictions" && <PredictiveAnalytics />}
            {activeTab === "vault" && <SecureVault />}
            {activeTab === "copilot" && <AIReportGenerator />}
            {activeTab === "assurance" && <AssuranceConsole />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. COGNITIVE INCIDENT OVERLAY DETAIL DRAWER */}
      <AnimatePresence>
        {selectedIncident && (
          <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-end p-4 backdrop-blur-sm" id="detail-drawer-overlay">
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="bg-slate-900 border border-slate-800 w-full max-w-lg h-full rounded-2xl flex flex-col justify-between shadow-2xl overflow-hidden relative"
              id="incident-detail-drawer"
            >
              {/* Drawer Top Header */}
              <div className="p-5 border-b border-slate-800 flex items-start justify-between bg-slate-950/60 flex-shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-sky-400 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-900/50 uppercase">
                      {selectedIncident.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{selectedIncident.id}</span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-100">{selectedIncident.title}</h2>
                </div>

                <button
                  id="btn-close-drawer"
                  onClick={() => setSelectedIncident(null)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs scrollbar-thin scrollbar-thumb-slate-800" id="drawer-scrollable-body">
                {/* Visual Alert Zone */}
                {selectedIncident.riskScore >= 80 && (
                  <div className="bg-rose-950/20 border border-rose-900/60 p-3 rounded-lg flex items-center space-x-3 text-rose-400 animate-pulse">
                    <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                    <span>CRITICAL THREAT ZONE: This incident triggers regional resource alerts.</span>
                  </div>
                )}

                {/* Grid stats parameters */}
                <div className="grid grid-cols-2 gap-4 bg-slate-950 p-3.5 rounded-lg border border-slate-850 font-mono text-[10px]">
                  <div>
                    <span className="text-slate-500 block">JURISDICTION DISTRICT</span>
                    <strong className="text-slate-200 block text-xs mt-0.5">{selectedIncident.district}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">LOCAL STATION</span>
                    <strong className="text-slate-200 block text-xs mt-0.5">{selectedIncident.policeStation}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">DISPATCH TIMESTAMP</span>
                    <strong className="text-slate-200 block text-[11px] mt-0.5">{new Date(selectedIncident.dateTime).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">THREAT RISK SCORE</span>
                    <strong className="text-rose-500 block text-xs mt-0.5 font-bold">{selectedIncident.riskScore}% CRITICAL</strong>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Incident Dispatch Narrative</span>
                  <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-850">
                    {selectedIncident.description}
                  </p>
                </div>

                {/* Modus Operandi */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Modus Operandi (MO) Signature</span>
                  <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-850 font-mono text-[11px]">
                    {selectedIncident.modusOperandi}
                  </p>
                </div>

                {/* Cognitive Anomaly flag */}
                {selectedIncident.isAnomaly && (
                  <div className="p-3 bg-purple-950/15 border border-purple-900/30 rounded-lg space-y-1 text-[11px]">
                    <span className="font-bold text-purple-400 uppercase tracking-wider flex items-center space-x-1.5 font-mono">
                      <Brain className="w-4 h-4 animate-pulse" />
                      <span>Cognitive Anomaly Detected</span>
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {selectedIncident.anomalyReason}
                    </p>
                  </div>
                )}
              </div>

              {/* Drawer Bottom Actions */}
              <div className="p-4 border-t border-slate-800 bg-slate-950/60 grid grid-cols-2 gap-3 flex-shrink-0">
                <button
                  id="drawer-btn-encrypt"
                  onClick={() => {
                    setSelectedIncident(null);
                    setActiveTab("vault");
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>SEAL IN CRYPTO VAULT</span>
                </button>

                <button
                  id="drawer-btn-copilot"
                  onClick={() => {
                    setSelectedIncident(null);
                    setActiveTab("copilot");
                  }}
                  className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-mono font-bold py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Brain className="w-4 h-4" />
                  <span>AI REPORT ASSISTANCE</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. TACTICAL FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 mt-12 text-center" id="master-bunker-footer">
        <div className="max-w-7xl mx-auto px-4 text-xs text-slate-600 space-y-2">
          <p className="font-mono uppercase tracking-wider">
            Secured State Crime Records Bureau (SCRB) Terminal Gateway v4.5
          </p>
          <p>
            Confidentiality Notice: Access to this analytical environment is tracked, logged, and cryptographically signed. Unauthorized access is subject to severe statutory penalties.
          </p>
          <p className="text-[10px] text-slate-700">
            Powered by KSP SCRB Cognitive Co-Pilot Cluster. Copyright 2026 Karnataka State Police.
          </p>
        </div>
      </footer>

    </div>
  );
}
