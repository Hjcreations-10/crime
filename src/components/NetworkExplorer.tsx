import React, { useState } from "react";
import { 
  Users, 
  Search, 
  MapPin, 
  Phone, 
  Briefcase, 
  ShieldAlert, 
  Fingerprint, 
  Activity, 
  Compass, 
  TrendingUp, 
  Share2, 
  Zap 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockSuspects, initialNetworkLinks, SuspectProfile, NetworkLink } from "../types";

export default function NetworkExplorer() {
  const [selectedSuspect, setSelectedSuspect] = useState<SuspectProfile>(mockSuspects[0]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("SUS-001");
  const [hiddenAssociationsFound, setHiddenAssociationsFound] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanLogs, setScanLogs] = useState<string[]>([]);

  // Fixed visual coordinate mappings for SVG nodes representing suspects, locations, and entities
  const nodePositions: Record<string, { x: number; y: number; label: string; type: string; color: string }> = {
    // Suspects
    "SUS-001": { x: 180, y: 150, label: "Aditya 'Neon' Hegde", type: "suspect", color: "#ef4444" },
    "SUS-002": { x: 380, y: 220, label: "Karan 'Manga' Shetty", type: "suspect", color: "#f97316" },
    "SUS-003": { x: 280, y: 350, label: "Dharma 'Kallu' Gouda", type: "suspect", color: "#eab308" },
    
    // Gang entities
    "Neon Shadow Cyber Network": { x: 100, y: 80, label: "Neon Shadow Gang", type: "gang", color: "#ec4899" },
    "Coastal Port Cartel": { x: 440, y: 120, label: "Coastal Port Cartel", type: "gang", color: "#a855f7" },
    "Northern Faction Syndicate": { x: 420, y: 380, label: "Northern Faction", type: "gang", color: "#14b8a6" },
    
    // Locations
    "Koramangala Tech Corridor, Sector 3": { x: 80, y: 220, label: "Koramangala", type: "location", color: "#38bdf8" },
    "Bunder Cargo Port, Wharf 4": { x: 460, y: 280, label: "Bunder Port", type: "location", color: "#38bdf8" },
    "Hubballi Safehouse": { x: 260, y: 220, label: "Hubballi Safehouse", type: "location", color: "#fb7185" },
    "Sultanpur Suburban Border": { x: 180, y: 380, label: "Sultanpur Border", type: "location", color: "#38bdf8" },
    
    // Shared parameters (Phones, Wallets)
    "+91-98801-02910 (Burner Phone)": { x: 110, y: 300, label: "Hegde Burner Phone", type: "phone", color: "#10b981" },
    "Crypto Wallet '0x3aB9c...'": { x: 280, y: 50, label: "Hacker Crypto Wallet", type: "financial", color: "#f43f5e" },
    "Apex FinCorp India": { x: 60, y: 150, label: "Apex FinCorp (Victim)", type: "victim", color: "#94a3b8" }
  };

  const handleScanAssociations = () => {
    setIsScanning(true);
    setScanLogs([]);
    const logs = [
      "Initializing AI Link Analyzer...",
      "Analyzing geospatial overlap in Hubballi City limits...",
      "Extracting communications from SIM card tower triangulation...",
      "Cross-referencing burner phone +91-98801-02910 with Port shipping databases...",
      "ALERT: Multi-hop correlation discovered between Cyber Syndicate and Cargo smugglers!",
      "Mapping Aditya Hegde directly to Karan Shetty's Hubballi Safehouse...",
      "Deep scanning completed successfully. Graph updated."
    ];

    logs.forEach((log, idx) => {
      setTimeout(() => {
        setScanLogs(prev => [...prev, log]);
        if (idx === logs.length - 1) {
          setIsScanning(false);
          setHiddenAssociationsFound(true);
        }
      }, (idx + 1) * 600);
    });
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    // If it is a suspect, select them in the sidebar
    const suspect = mockSuspects.find(s => s.id === nodeId || s.name.includes(nodeId));
    if (suspect) setSelectedSuspect(suspect);
  };

  // Determine current active links
  const activeLinks = initialNetworkLinks;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="network-explorer-viewport">
      {/* LEFT COLUMN: Suspect profile cards */}
      <div className="lg:col-span-4 flex flex-col space-y-4 h-[640px]" id="suspects-profile-panel">
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex-1 flex flex-col min-h-0 backdrop-blur-md">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-rose-500" />
              <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-100">Criminal Profiles</h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 bg-slate-800 rounded">
              KSP Intelligence Unit
            </span>
          </div>

          <div className="space-y-2 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {mockSuspects.map((suspect) => {
              const isSelected = selectedSuspect.id === suspect.id;
              
              return (
                <button
                  key={suspect.id}
                  id={`btn-suspect-${suspect.id}`}
                  onClick={() => {
                    setSelectedSuspect(suspect);
                    setSelectedNodeId(suspect.id);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-all border flex items-start space-x-3 ${
                    isSelected
                      ? "bg-slate-800/80 border-rose-500/50 shadow-md shadow-rose-500/10"
                      : "bg-slate-950/40 border-slate-900/60 hover:bg-slate-900/50 hover:border-slate-800"
                  }`}
                >
                  {/* Fingerprint profile representation */}
                  <div 
                    className="p-2 rounded-lg border flex-shrink-0"
                    style={{ borderColor: `${suspect.avatarColor}40`, backgroundColor: `${suspect.avatarColor}10` }}
                  >
                    <Fingerprint className="w-5 h-5" style={{ color: suspect.avatarColor }} />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-200 truncate">{suspect.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">Age {suspect.age}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 font-medium italic truncate">"{suspect.alias}"</span>
                      <span className={`font-mono font-bold ${
                        suspect.riskLevel === "Critical" ? "text-rose-500" : "text-amber-500"
                      }`}>
                        {suspect.riskLevel} Risk
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-500 truncate mt-1">
                      MO: {suspect.primaryMO}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Suspect detailed profile card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 h-[250px] flex flex-col justify-between backdrop-blur-md" id="suspect-mo-drilldown">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                <span>MO Tracker: {selectedSuspect.alias}</span>
              </span>
              <span className="text-[9px] font-mono bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded border border-rose-900">
                {selectedSuspect.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2 text-[11px]">
              <div>
                <p className="text-[9px] text-slate-500 uppercase font-mono">Affiliation Group</p>
                <p className="font-semibold text-slate-300 truncate">{selectedSuspect.gangAssociation}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-500 uppercase font-mono">KSP Active Dossiers</p>
                <p className="font-semibold text-slate-300">{selectedSuspect.activeCasesCount} active cases</p>
              </div>
              <div className="col-span-2">
                <p className="text-[9px] text-slate-500 uppercase font-mono">Modus Operandi Details</p>
                <p className="text-slate-400 leading-relaxed mt-0.5 text-[10px]">
                  {selectedSuspect.primaryMO}. Operates cross-jurisdiction (e.g. tracks transit routes, and coordinates via localized burner cards).
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-2 rounded border border-slate-850 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Linked KSP Case Files:</span>
            <span className="text-rose-400 font-bold">{selectedSuspect.linkedIncidentIds.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* CENTER & RIGHT COLUMNS: Visual Network Chart Stage */}
      <div className="lg:col-span-8 flex flex-col space-y-4" id="network-visualizer-container">
        {/* Switchboard and Hidden Alliance scanning */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
          <div className="space-y-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
              <Compass className="w-4 h-4 text-rose-400" />
              <span>Link Analysis & Association Detector</span>
            </h3>
            <p className="text-[10px] text-slate-500">
              Interactive node-link visualization mapping suspects, vehicles, safehouses, and communications.
            </p>
          </div>

          <button
            id="btn-scan-alliances"
            onClick={handleScanAssociations}
            disabled={isScanning}
            className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2 rounded text-xs font-semibold font-mono transition-all ${
              isScanning
                ? "bg-rose-950/50 text-rose-400 border border-rose-900 cursor-not-allowed"
                : hiddenAssociationsFound
                ? "bg-slate-800 text-emerald-400 border border-emerald-900/50"
                : "bg-rose-600 hover:bg-rose-500 text-slate-950 shadow-md shadow-rose-600/10 cursor-pointer"
            }`}
          >
            <Zap className={`w-4 h-4 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? "SCANNING SYNDICATES..." : hiddenAssociationsFound ? "SCAN SUCCESSFUL (100%)" : "SCAN FOR HIDDEN ALLIANCES"}</span>
          </button>
        </div>

        {/* Network SVG Viewport */}
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 h-[510px] relative overflow-hidden flex flex-col shadow-inner" id="network-svg-canvas">
          {/* Scanning Terminal Logs overlay */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 0.95, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950/95 z-20 flex flex-col p-6 font-mono text-xs text-rose-500 overflow-y-auto justify-end border border-slate-800 rounded-lg"
              >
                <div className="flex items-center space-x-2 mb-4 text-sm font-bold border-b border-rose-950 pb-2">
                  <Activity className="w-5 h-5 animate-pulse" />
                  <span>KSP CRIMINOLOGICAL COGNITIVE MATCH PROCESSOR</span>
                </div>
                <div className="space-y-1 text-slate-400">
                  {scanLogs.map((log, index) => (
                    <div key={index} className="flex items-start space-x-1.5">
                      <span className="text-rose-500">[{index + 1}]</span>
                      <span className={log.includes("ALERT") ? "text-rose-400 font-bold" : ""}>{log}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SVG representation of nodes and links */}
          <svg
            id="criminological-node-svg"
            className="w-full h-full max-w-[700px] max-h-[460px] mx-auto select-none"
            viewBox="0 0 540 430"
          >
            {/* Markers for links */}
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="15" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155" />
              </marker>
            </defs>

            {/* LINKS LAYER */}
            {activeLinks.map((link, index) => {
              const fromNode = nodePositions[link.source];
              const toNode = nodePositions[link.target];

              // Skip link if any node coordinate is undefined
              if (!fromNode || !toNode) return null;

              // If hidden association is found, draw the secret link with high pulsing glow
              const isSecretAlliance = 
                (link.source === "Neon Shadow Cyber Network" && link.target === "Coastal Port Cartel") ||
                (link.source === "SUS-001" && link.target === "Hubballi Safehouse");

              if (isSecretAlliance && !hiddenAssociationsFound) return null;

              const isHighlighted = selectedNodeId === link.source || selectedNodeId === link.target;

              return (
                <g key={`link-${index}`}>
                  {/* Glowing background for active selection or secret alliance */}
                  {(isHighlighted || isSecretAlliance) && (
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isSecretAlliance ? "#ec4899" : "#f43f5e"}
                      strokeWidth={isSecretAlliance ? 3.5 : 2.5}
                      strokeDasharray={isSecretAlliance ? "4 4" : "none"}
                      opacity="0.4"
                      className={isSecretAlliance ? "animate-pulse" : ""}
                    />
                  )}

                  {/* Standard Link Line */}
                  <line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isSecretAlliance ? "#db2777" : isHighlighted ? "#cbd5e1" : "#1e293b"}
                    strokeWidth={isSecretAlliance ? 2 : isHighlighted ? 1.5 : 1}
                    className="transition-colors"
                  />
                  
                  {/* Link Label */}
                  {isHighlighted && (
                    <text
                      x={(fromNode.x + toNode.x) / 2}
                      y={(fromNode.y + toNode.y) / 2 - 4}
                      fill="#94a3b8"
                      className="text-[7px] font-mono text-center fill-slate-400 select-none"
                    >
                      {link.type.toUpperCase()}
                    </text>
                  )}
                </g>
              );
            })}

            {/* NODES LAYER */}
            {Object.entries(nodePositions).map(([id, node]) => {
              // Secret safehouse node and cartel link are revealed only after scan
              const isSecretNode = id === "Hubballi Safehouse" || id === "Coastal Port Cartel";
              if (isSecretNode && !hiddenAssociationsFound) return null;

              const isSelected = selectedNodeId === id;
              const isSuspect = node.type === "suspect";

              return (
                <g 
                  key={id} 
                  className="cursor-pointer"
                  onClick={() => handleNodeClick(id)}
                >
                  {/* Glowing background node */}
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSuspect ? 18 : 14}
                      fill="none"
                      stroke={node.color}
                      strokeWidth="2"
                      opacity="0.6"
                      className="animate-pulse"
                    />
                  )}

                  {/* Main Node Body */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSuspect ? 10 : 7}
                    fill={node.color}
                    className="hover:scale-125 transition-transform"
                    opacity={isSelected ? 1 : 0.8}
                  />

                  {/* Inner center indicator */}
                  {isSuspect && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="4.5"
                      fill="#020617"
                    />
                  )}

                  {/* Node Label Text */}
                  <text
                    x={node.x}
                    y={node.y + (isSuspect ? 20 : 15)}
                    fill={isSelected ? "#f1f5f9" : "#64748b"}
                    className={`text-[8px] font-mono text-center font-semibold text-slate-300`}
                    textAnchor="middle"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Node detail popover indicator at bottom of canvas */}
          <div className="absolute bottom-4 left-4 bg-slate-900/95 border border-slate-800 p-2.5 rounded max-w-[280px] text-[10px] leading-relaxed backdrop-blur select-none">
            <span className="font-bold text-sky-400 block mb-0.5 uppercase tracking-wider">Entity Spotlight:</span>
            {nodePositions[selectedNodeId] ? (
              <span className="text-slate-300">
                <strong className="text-slate-100">{nodePositions[selectedNodeId].label}</strong> ({nodePositions[selectedNodeId].type.toUpperCase()}). Click any node on the graph to drill into criminal associations and communications.
              </span>
            ) : (
              <span className="text-slate-500">Select any entity node to inspect links.</span>
            )}
          </div>

          {/* Key Legend */}
          <div className="absolute top-4 right-4 bg-slate-900/90 border border-slate-800 p-2 rounded flex flex-col space-y-1 text-[8px] font-mono text-slate-400">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>Suspects</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              <span>Gangs/Syndicates</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Locations/Safehouses</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Burner Devices</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
