import React, { useState } from "react";
import { 
  Shield, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Activity, 
  Locate, 
  Search,
  Filter,
  Flame
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { karnatakaDistricts, mockIncidents, DistrictProfile, IncidentRecord } from "../types";

interface TacticalMapProps {
  onSelectIncident: (incident: IncidentRecord) => void;
}

type TimeOfDay = "Morning" | "Afternoon" | "Evening" | "Night Shift";

export default function TacticalMap({ onSelectIncident }: TacticalMapProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictProfile>(karnatakaDistricts[0]);
  const [selectedTime, setSelectedTime] = useState<TimeOfDay>("Night Shift");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);

  // Geolocation center point offsets for map coordinates representation
  const mapCoordinates: Record<string, { x: number; y: number; color: string }> = {
    "Bengaluru City": { x: 340, y: 390, color: "#38bdf8" }, // cyan
    "Mangaluru (Dakshina Kannada)": { x: 120, y: 330, color: "#f43f5e" }, // rose/red
    "Mysuru City": { x: 260, y: 440, color: "#eab308" }, // amber
    "Kalaburagi District": { x: 310, y: 90, color: "#ec4899" }, // pink
    "Belagavi District": { x: 100, y: 170, color: "#10b981" }, // emerald
    "Hubballi-Dharwad City": { x: 170, y: 220, color: "#a855f7" } // purple
  };

  // Pre-calculate aggregate risk metrics for all districts based on active filters (categoryFilter)
  const districtRiskMetrics = karnatakaDistricts.reduce((acc, district) => {
    const districtIncidents = mockIncidents.filter(
      i => i.district === district.name && (categoryFilter === "All" || i.category === categoryFilter)
    );
    const aggregateRisk = districtIncidents.reduce((sum, i) => sum + i.riskScore, 0);
    acc[district.name] = { aggregateRisk, ratio: 0, color: "#38bdf8" }; // Default initial
    return acc;
  }, {} as Record<string, { aggregateRisk: number; ratio: number; color: string }>);

  // Find max risk across all districts to normalize ratios and avoid division by zero
  const maxRiskAcrossDistricts = Math.max(
    ...Object.values(districtRiskMetrics).map(m => m.aggregateRisk),
    1
  );

  // Helper function to interpolate beautiful high-visibility thermal colors
  // 0.0 -> Cyber Cyan (#06b6d4), 0.5 -> Warn Amber (#f59e0b), 1.0 -> Alert Red (#f43f5e)
  const getThermalColor = (ratio: number): string => {
    let r, g, b;
    if (ratio < 0.5) {
      // Scale ratio from 0..0.5 to 0..1
      const factor = ratio * 2;
      r = Math.round(6 + (245 - 6) * factor);
      g = Math.round(182 + (158 - 182) * factor);
      b = Math.round(212 + (11 - 212) * factor);
    } else {
      // Scale ratio from 0.5..1 to 0..1
      const factor = (ratio - 0.5) * 2;
      r = Math.round(245 + (244 - 245) * factor);
      g = Math.round(158 + (63 - 158) * factor);
      b = Math.round(11 + (94 - 11) * factor);
    }
    return `rgb(${r}, ${g}, ${b})`;
  };

  // Populate the normalized ratios and exact interpolated thermal colors
  karnatakaDistricts.forEach(district => {
    if (districtRiskMetrics[district.name]) {
      const agg = districtRiskMetrics[district.name].aggregateRisk;
      const ratio = agg / maxRiskAcrossDistricts;
      districtRiskMetrics[district.name].ratio = ratio;
      // We calculate color intensity dynamically based on risk ratio
      districtRiskMetrics[district.name].color = getThermalColor(ratio);
    }
  });

  // Filter incidents based on time, district, category, search query
  const filteredIncidents = mockIncidents.filter(incident => {
    // Spatiotemporal mapping: filter by time of day
    const hour = new Date(incident.dateTime).getHours();
    let incidentTime: TimeOfDay = "Morning";
    if (hour >= 12 && hour < 18) incidentTime = "Afternoon";
    else if (hour >= 18 && hour < 24) incidentTime = "Evening";
    else incidentTime = "Night Shift";

    if (incidentTime !== selectedTime) return false;

    // Filter by district if selected
    if (selectedDistrict && incident.district !== selectedDistrict.name) return false;

    // Filter by category
    if (categoryFilter !== "All" && incident.category !== categoryFilter) return false;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        incident.title.toLowerCase().includes(query) ||
        incident.locationName.toLowerCase().includes(query) ||
        incident.modusOperandi.toLowerCase().includes(query)
      );
    }

    return true;
  });

  // Calculate stats for current configuration
  const totalIncidentsInDistrict = mockIncidents.filter(i => i.district === selectedDistrict.name).length;
  const highRiskIncidentsCount = mockIncidents.filter(
    i => i.district === selectedDistrict.name && i.riskScore >= 80
  ).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="tactical-map-viewport">
      {/* LEFT COLUMN: District Selector and Details */}
      <div className="lg:col-span-4 flex flex-col space-y-4 h-[640px]" id="district-selector-panel">
        {/* District list selector */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex-1 flex flex-col min-h-0 backdrop-blur-md">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-sky-400" />
              <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-100">KSP Jurisdictions</h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 bg-slate-800 rounded">
              SCRB Network
            </span>
          </div>

          {/* Quick Stats Search */}
          <div className="relative mb-3">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search active districts..."
              className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 pl-8 pr-4 text-xs text-slate-300 focus:outline-none focus:border-sky-500 placeholder-slate-600 transition-colors"
              onChange={(e) => {
                const term = e.target.value.toLowerCase();
                const matched = karnatakaDistricts.find(d => d.name.toLowerCase().includes(term));
                if (matched) setSelectedDistrict(matched);
              }}
            />
          </div>

          <div className="space-y-1.5 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {karnatakaDistricts.map((district) => {
              const isSelected = selectedDistrict.id === district.id;
              const hasCriticalRisk = district.riskScore >= 75;
              
              return (
                <button
                  key={district.id}
                  id={`btn-district-${district.id}`}
                  onClick={() => setSelectedDistrict(district)}
                  className={`w-full text-left p-3 rounded-lg transition-all border flex items-center justify-between ${
                    isSelected
                      ? "bg-slate-800/80 border-sky-500/50 shadow-md shadow-sky-500/10"
                      : "bg-slate-950/40 border-slate-900/60 hover:bg-slate-900/50 hover:border-slate-800"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        hasCriticalRisk ? "bg-rose-500 animate-pulse" : "bg-emerald-500"
                      }`} />
                      <span className="text-xs font-medium text-slate-200">{district.name}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-500">
                      <span>HQ: {district.regionalHQ.split(",")[0]}</span>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end space-y-1">
                    <div className="flex items-center space-x-1">
                      {district.riskTrend === "rising" && <TrendingUp className="w-3 h-3 text-rose-500" />}
                      {district.riskTrend === "declining" && <TrendingDown className="w-3 h-3 text-emerald-500" />}
                      {district.riskTrend === "stable" && <Minus className="w-3 h-3 text-slate-500" />}
                      <span className="text-xs font-mono font-semibold text-slate-300">
                        Risk: {district.riskScore}%
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      {district.totalActiveCases} active cases
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected District Drill-down details */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 h-[250px] flex flex-col backdrop-blur-md" id="district-drilldown-panel">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              {selectedDistrict.name} Drill-Down
            </h3>
            <span className="text-[10px] font-mono bg-sky-950 text-sky-300 px-1.5 py-0.5 rounded border border-sky-900">
              Zone Active
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-3 text-xs flex-1">
            <div className="space-y-2">
              <div>
                <p className="text-[10px] text-slate-500 uppercase">Regional HQ Address</p>
                <p className="font-medium text-slate-300 text-[11px] truncate">{selectedDistrict.regionalHQ}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase">Designated Hotspots</p>
                <div className="space-y-0.5 mt-1">
                  {selectedDistrict.hotspotAreas.slice(0, 2).map((h, idx) => (
                    <div key={idx} className="flex items-center space-x-1 text-[10px] text-rose-400 font-mono">
                      <span className="w-1 h-1 rounded-full bg-rose-500 animate-ping" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 border-l border-slate-800 pl-3">
              <div>
                <p className="text-[10px] text-slate-500 uppercase">Assigned Police Stations</p>
                <p className="font-mono text-xs font-semibold text-sky-300 mt-0.5">
                  {selectedDistrict.policeStations.length} Active Stations
                </p>
                <p className="text-[9px] text-slate-400 truncate mt-0.5">
                  {selectedDistrict.policeStations.slice(0, 3).join(", ")}...
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase">Spatiotemporal Load</p>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex-1 bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-sky-500 h-full" 
                      style={{ width: `${selectedDistrict.riskScore}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">{selectedDistrict.riskScore}%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 p-2 rounded border border-slate-800/80 flex items-center justify-between text-[11px]">
            <div className="flex items-center space-x-1.5 text-slate-400">
              <Activity className="w-3.5 h-3.5 text-sky-500 animate-pulse" />
              <span>District Risk Level:</span>
            </div>
            <span className={`font-bold font-mono uppercase ${
              selectedDistrict.riskScore >= 75 
                ? "text-rose-500 animate-pulse" 
                : selectedDistrict.riskScore >= 55 
                ? "text-amber-500" 
                : "text-emerald-500"
            }`}>
              {selectedDistrict.riskScore >= 75 ? "CRITICAL" : selectedDistrict.riskScore >= 55 ? "ELEVATED" : "NORMAL"}
            </span>
          </div>
        </div>
      </div>

      {/* CENTER & RIGHT COLUMNS: The Tactical Map and Filters */}
      <div className="lg:col-span-8 flex flex-col space-y-4" id="map-canvas-container">
        {/* Filters and Spatiotemporal time slider */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md" id="map-controls-panel">
          {/* Spatiotemporal slider */}
          <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <Clock className="w-3 h-3 text-sky-400" />
              <span>Spatiotemporal Hotspot Layer (Time of Day)</span>
            </span>
            <div className="flex bg-slate-950 p-1 rounded-md border border-slate-800">
              {(["Morning", "Afternoon", "Evening", "Night Shift"] as TimeOfDay[]).map((time) => {
                const isActive = selectedTime === time;
                return (
                  <button
                    key={time}
                    id={`btn-time-${time.replace(" ", "-")}`}
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-1 text-xs rounded transition-all font-mono ${
                      isActive
                        ? "bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Quick Filters */}
          <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <Filter className="w-3 h-3 text-sky-400" />
              <span>Crime Classification Filter</span>
            </span>
            <select
              id="crime-category-filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500 w-full sm:w-48"
            >
              <option value="All">All Crime Classifications</option>
              <option value="Cyber Crime">Cyber Crime</option>
              <option value="Narcotics">Narcotics</option>
              <option value="Violent Crime">Violent Crime</option>
              <option value="Financial Fraud">Financial Fraud</option>
              <option value="Organized Theft">Organized Theft</option>
              <option value="Smuggling">Smuggling</option>
            </select>
          </div>

          {/* Geospatial Heatmap Layer Control */}
          <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <Flame className="w-3 h-3 text-rose-400 animate-pulse" />
              <span>Geospatial Heatmap Layer</span>
            </span>
            <button
              id="btn-toggle-heatmap"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`px-4 py-1.5 rounded-md text-xs font-mono font-semibold transition-all border cursor-pointer flex items-center justify-center space-x-2 ${
                showHeatmap
                  ? "bg-rose-500/10 border-rose-500/40 text-rose-400 hover:bg-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                  : "bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-400 hover:border-slate-700"
              }`}
            >
              <Flame className={`w-3.5 h-3.5 ${showHeatmap ? "text-rose-500 fill-rose-500" : "text-slate-600"}`} />
              <span>{showHeatmap ? "HEATMAP: ON" : "HEATMAP: OFF"}</span>
            </button>
          </div>
        </div>

        {/* Map Stage */}
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex-1 h-[510px] relative overflow-hidden flex flex-col items-center justify-center shadow-inner" id="karnataka-map-stage">
          {/* Compass Rose */}
          <div className="absolute top-4 right-4 text-slate-600 flex flex-col items-center select-none font-mono text-[10px] border border-slate-900 p-2 rounded">
            <span>N</span>
            <div className="w-0.5 h-6 bg-sky-500/50 my-0.5 relative">
              <div className="absolute top-0 left-[-2px] w-1.5 h-1.5 bg-sky-500 rounded-full" />
            </div>
            <div className="flex space-x-4">
              <span>W</span>
              <span>E</span>
            </div>
            <span>S</span>
          </div>

          {/* Geospatial Heatmap Legend */}
          {showHeatmap && (
            <div className="absolute top-24 right-4 bg-slate-900/90 border border-slate-800 p-2 rounded flex flex-col space-y-1.5 backdrop-blur text-[9px] font-mono select-none w-36 shadow-lg z-20">
              <span className="text-[9px] font-semibold text-rose-400 uppercase tracking-wider flex items-center space-x-1">
                <Flame className="w-3 h-3 text-rose-500 animate-pulse" />
                <span>Risk Intensity</span>
              </span>
              <div className="h-2 w-full bg-gradient-to-r from-slate-900 via-rose-500/50 to-rose-500 rounded border border-slate-800" />
              <div className="flex justify-between text-[8px] text-slate-500">
                <span>LOW RISK</span>
                <span>CRITICAL</span>
              </div>
              <div className="border-t border-slate-800 pt-1 mt-1 text-[8px] text-slate-400 leading-tight">
                Opacity scale represents aggregate district riskScore.
              </div>
            </div>
          )}

          {/* Time & Alert Banner Overlay */}
          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded flex items-center space-x-3 backdrop-blur shadow-lg">
            <div className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full bg-red-500 ${selectedTime === "Night Shift" ? "animate-ping" : "animate-pulse"}`} />
              <span className="text-[10px] font-mono text-slate-200 uppercase font-semibold">
                {selectedTime} Feed
              </span>
            </div>
            <span className="w-px h-3.5 bg-slate-800" />
            <span className="text-[10px] font-mono text-slate-400">
              District Overlay: <span className="text-sky-400 font-bold">{selectedDistrict.name}</span>
            </span>
          </div>

          {/* Emerging Trend Pulsing Indicator at bottom of the map */}
          {selectedDistrict.riskScore >= 75 && (
            <div className="absolute bottom-4 left-4 right-4 bg-red-950/40 border border-red-900/60 p-2 rounded-md flex items-center justify-between text-xs animate-pulse backdrop-blur">
              <div className="flex items-center space-x-2 text-rose-400 font-medium">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>EMERGING SPIKE ALERT: High crime anomaly trend detected in {selectedDistrict.name}!</span>
              </div>
              <span className="text-[9px] font-mono text-rose-400 bg-rose-900/40 px-1.5 py-0.5 rounded border border-rose-800">
                Pulsing Red-Zone
              </span>
            </div>
          )}

          {/* SVG Map Canvas */}
          <svg
            id="tactical-svg-map"
            className="w-full h-full max-w-[580px] max-h-[440px]"
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Grid Pattern Background for Military/Tactical Grid look */}
            <defs>
              <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#0f172a" strokeWidth="0.5" />
              </pattern>
              {/* Dynamic Radial Gradients: Colors computed dynamically based on aggregate riskScore */}
              {karnatakaDistricts.map(district => {
                const metrics = districtRiskMetrics[district.name];
                if (!metrics) return null;
                // High-risk has reddish core, lower-risk is cyan-colored
                return (
                  <radialGradient key={`heat-grad-${district.id}`} id={`heat-grad-${district.id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={metrics.color} stopOpacity="0.9" />
                    <stop offset="30%" stopColor={metrics.color} stopOpacity="0.55" />
                    <stop offset="65%" stopColor={metrics.color} stopOpacity="0.2" />
                    <stop offset="100%" stopColor={metrics.color} stopOpacity="0" />
                  </radialGradient>
                );
              })}
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Simulated Karnataka Regional Boundary Map */}
            {/* Drawing stylized, beautiful polygon boundaries for KSP Districts */}
            {/* Bengaluru polygon */}
            <polygon
              id="poly-bengaluru"
              points="300,370 360,350 390,380 370,420 310,410"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "bengaluru"
                  ? "fill-sky-500/20 stroke-sky-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "bengaluru")!)}
            />
            <text x="325" y="385" fill="#94a3b8" className="text-[10px] font-mono select-none pointer-events-none font-bold">
              BENGALURU
            </text>

            {/* Mysuru polygon */}
            <polygon
              id="poly-mysuru"
              points="210,410 280,390 305,430 270,460 215,440"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "mysuru"
                  ? "fill-yellow-500/20 stroke-yellow-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "mysuru")!)}
            />
            <text x="235" y="425" fill="#94a3b8" className="text-[10px] font-mono select-none pointer-events-none">
              MYSURU
            </text>

            {/* Mangaluru polygon */}
            <polygon
              id="poly-mangaluru"
              points="90,290 145,310 150,350 110,360 85,320"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "mangaluru"
                  ? "fill-rose-500/20 stroke-rose-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "mangaluru")!)}
            />
            <text x="95" y="325" fill="#94a3b8" className="text-[9px] font-mono select-none pointer-events-none">
              MANGALURU
            </text>

            {/* Belagavi polygon */}
            <polygon
              id="poly-belagavi"
              points="75,120 135,110 155,160 120,200 80,170"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "belagavi"
                  ? "fill-emerald-500/20 stroke-emerald-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "belagavi")!)}
            />
            <text x="90" y="150" fill="#94a3b8" className="text-[10px] font-mono select-none pointer-events-none">
              BELAGAVI
            </text>

            {/* Hubballi-Dharwad polygon */}
            <polygon
              id="poly-hubballi"
              points="145,170 210,180 205,240 150,250 135,210"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "hubballi"
                  ? "fill-purple-500/20 stroke-purple-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "hubballi")!)}
            />
            <text x="145" y="215" fill="#94a3b8" className="text-[9px] font-mono select-none pointer-events-none">
              HUBBALLI-DHARWAD
            </text>

            {/* Kalaburagi polygon */}
            <polygon
              id="poly-kalaburagi"
              points="245,60 350,50 370,120 280,140 250,110"
              className={`transition-colors duration-500 cursor-pointer stroke-2 ${
                selectedDistrict.id === "kalaburagi"
                  ? "fill-pink-500/20 stroke-pink-400"
                  : "fill-slate-900/60 stroke-slate-800 hover:fill-slate-800/50"
              }`}
              onClick={() => setSelectedDistrict(karnatakaDistricts.find(d => d.id === "kalaburagi")!)}
            />
            <text x="270" y="95" fill="#94a3b8" className="text-[10px] font-mono select-none pointer-events-none">
              KALABURAGI
            </text>

            {/* Connecting lines of administrative zones */}
            <path
              d="M 145 110 L 260,110 L 300,370 L 280,390 L 150 350 L 145 170 Z"
              stroke="#1e293b"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="pointer-events-none"
            />

            {/* GEOSPATIAL HEATMAP LAYER (DENSE CRIME AGGREGATES) */}
            {showHeatmap && (
              <g id="heatmap-overlay-layer" className="pointer-events-none transition-opacity duration-500">
                {karnatakaDistricts.map(district => {
                  const coords = mapCoordinates[district.name];
                  const metrics = districtRiskMetrics[district.name];
                  if (!coords || !metrics || metrics.aggregateRisk === 0) return null;

                  const ratio = metrics.ratio;
                  
                  // Heatmap parameters: Opacity and Radius dynamically scale with the aggregate risk score
                  const dynamicOpacity = ratio * 0.75 + 0.15; // Opacity scales dynamically
                  const dynamicRadius = 35 + ratio * 75;     // Radius scales with risk volume

                  return (
                    <g key={`heat-glow-${district.id}`}>
                      {/* Outer dissipation ring for visual softness */}
                      <circle
                        cx={coords.x}
                        cy={coords.y}
                        r={dynamicRadius * 1.3}
                        fill={`url(#heat-grad-${district.id})`}
                        opacity={dynamicOpacity * 0.25}
                        className="transition-all duration-700 ease-in-out animate-pulse"
                        style={{ animationDuration: "4s" }}
                      />
                      {/* Main Outskirts */}
                      <circle
                        cx={coords.x}
                        cy={coords.y}
                        r={dynamicRadius}
                        fill={`url(#heat-grad-${district.id})`}
                        opacity={dynamicOpacity * 0.6}
                        className="transition-all duration-700 ease-in-out"
                      />
                      {/* High-intensity Core */}
                      <circle
                        cx={coords.x}
                        cy={coords.y}
                        r={dynamicRadius * 0.4}
                        fill={`url(#heat-grad-${district.id})`}
                        opacity={dynamicOpacity}
                        className="transition-all duration-700 ease-in-out"
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {/* PLOTTING HOTSPOT PULSES AND ACTIVE INCIDENTS */}
            {filteredIncidents.map((incident) => {
              const coords = mapCoordinates[incident.district];
              if (!coords) return null;

              // Derive customized coordinates using lat/lng offsets
              const plotX = coords.x + incident.latOffset;
              const plotY = coords.y + incident.lngOffset;

              const isHighRisk = incident.riskScore >= 80;

              return (
                <g key={incident.id} className="cursor-pointer">
                  {/* Glowing Pulse Ring */}
                  <circle
                    cx={plotX}
                    cy={plotY}
                    r={isHighRisk ? 18 : 12}
                    fill="none"
                    stroke={coords.color}
                    strokeWidth="1.5"
                    opacity="0.8"
                    className="animate-ping"
                    style={{ animationDuration: isHighRisk ? "1.5s" : "3s" }}
                  />

                  {/* Incident Solid Core */}
                  <circle
                    id={`map-node-${incident.id}`}
                    cx={plotX}
                    cy={plotY}
                    r={isHighRisk ? 6 : 4.5}
                    fill={coords.color}
                    onClick={() => onSelectIncident(incident)}
                    className="hover:scale-150 transition-transform"
                  />

                  {/* Text Label on Hover or if High Risk */}
                  {isHighRisk && (
                    <text
                      x={plotX + 10}
                      y={plotY + 4}
                      fill={coords.color}
                      className="text-[8px] font-bold font-mono pointer-events-none"
                    >
                      ALERT: {incident.title.split(" ")[0]}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Time & incident feed statistics label */}
          <div className="absolute bottom-4 right-4 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded text-[10px] font-mono text-slate-400 select-none">
            {filteredIncidents.length} active threats at <span className="text-sky-400 font-bold">{selectedTime}</span>
          </div>
        </div>

        {/* Filtered Incidents List Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 backdrop-blur-md" id="filtered-incident-feed">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-2">
            <Locate className="w-4 h-4 text-sky-400" />
            <span>Operational Dispatch: {selectedDistrict.name} ({selectedTime})</span>
          </h3>

          {filteredIncidents.length === 0 ? (
            <div className="text-center py-4 text-slate-500 text-xs">
              No active incidents reported for {selectedDistrict.name} during the {selectedTime} shift.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[140px] overflow-y-auto pr-1">
              {filteredIncidents.map((incident) => {
                const colorMap = mapCoordinates[incident.district]?.color || "#38bdf8";
                return (
                  <div
                    key={incident.id}
                    id={`incident-card-${incident.id}`}
                    onClick={() => onSelectIncident(incident)}
                    className="bg-slate-950/80 border border-slate-800/80 hover:border-sky-500/40 p-2.5 rounded-lg cursor-pointer transition-colors flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono font-bold tracking-wider uppercase px-1.5 py-0.5 rounded" style={{ backgroundColor: `${colorMap}15`, color: colorMap }}>
                          {incident.category}
                        </span>
                        <h4 className="text-xs font-semibold text-slate-200 mt-1 truncate max-w-[200px]">{incident.title}</h4>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-300">
                        Risk: {incident.riskScore}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2">
                      <span className="truncate max-w-[150px]">{incident.locationName}</span>
                      <span className="font-mono text-sky-400">{incident.id}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
