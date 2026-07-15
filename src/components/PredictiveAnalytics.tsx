import React, { useState } from "react";
import { 
  TrendingUp, 
  Brain, 
  AlertOctagon, 
  Layers, 
  LineChart as LucideLineChart, 
  ChevronRight, 
  HelpCircle,
  Database,
  ArrowRightLeft
} from "lucide-react";
import { 
  ResponsiveContainer, 
  ComposedChart, 
  LineChart,
  Line, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  Area, 
  AreaChart 
} from "recharts";
import { karnatakaDistricts, mockIncidents } from "../types";

export default function PredictiveAnalytics() {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("bengaluru");
  const activeDistrict = karnatakaDistricts.find(d => d.id === selectedDistrictId) || karnatakaDistricts[0];

  // 1. Prepare data for Socio-Economic correlation chart
  const socioEconomicData = karnatakaDistricts.map(d => ({
    name: d.name.replace(" District", "").replace(" City", "").split(" ")[0],
    poverty: d.povertyRate,
    unemployment: d.unemploymentRate,
    risk: d.riskScore,
    literacy: d.literacyRate
  }));

  // 2. Prepare mock forecasting data (Jul 2026 to Dec 2026) for selected district
  const districtForecasts: Record<string, Array<{ month: string; cyberRisk: number; violentRisk: number; organizedTheftRisk: number }>> = {
    "bengaluru": [
      { month: "Jul '26", cyberRisk: 88, violentRisk: 42, organizedTheftRisk: 60 },
      { month: "Aug '26", cyberRisk: 91, violentRisk: 39, organizedTheftRisk: 58 },
      { month: "Sep '26", cyberRisk: 94, violentRisk: 45, organizedTheftRisk: 62 },
      { month: "Oct '26", cyberRisk: 93, violentRisk: 48, organizedTheftRisk: 65 },
      { month: "Nov '26", cyberRisk: 96, violentRisk: 40, organizedTheftRisk: 61 },
      { month: "Dec '26", cyberRisk: 98, violentRisk: 43, organizedTheftRisk: 64 }
    ],
    "mangaluru": [
      { month: "Jul '26", cyberRisk: 60, violentRisk: 55, organizedTheftRisk: 72 },
      { month: "Aug '26", cyberRisk: 62, violentRisk: 52, organizedTheftRisk: 74 },
      { month: "Sep '26", cyberRisk: 65, violentRisk: 59, organizedTheftRisk: 78 },
      { month: "Oct '26", cyberRisk: 68, violentRisk: 62, organizedTheftRisk: 75 },
      { month: "Nov '26", cyberRisk: 70, violentRisk: 54, organizedTheftRisk: 71 },
      { month: "Dec '26", cyberRisk: 73, violentRisk: 56, organizedTheftRisk: 73 }
    ],
    "mysuru": [
      { month: "Jul '26", cyberRisk: 40, violentRisk: 30, organizedTheftRisk: 52 },
      { month: "Aug '26", cyberRisk: 42, violentRisk: 32, organizedTheftRisk: 48 },
      { month: "Sep '26", cyberRisk: 41, violentRisk: 35, organizedTheftRisk: 45 },
      { month: "Oct '26", cyberRisk: 45, violentRisk: 38, organizedTheftRisk: 50 },
      { month: "Nov '26", cyberRisk: 43, violentRisk: 29, organizedTheftRisk: 47 },
      { month: "Dec '26", cyberRisk: 46, violentRisk: 33, organizedTheftRisk: 51 }
    ],
    "kalaburagi": [
      { month: "Jul '26", cyberRisk: 32, violentRisk: 75, organizedTheftRisk: 65 },
      { month: "Aug '26", cyberRisk: 34, violentRisk: 78, organizedTheftRisk: 62 },
      { month: "Sep '26", cyberRisk: 38, violentRisk: 82, organizedTheftRisk: 64 },
      { month: "Oct '26", cyberRisk: 37, violentRisk: 80, organizedTheftRisk: 68 },
      { month: "Nov '26", cyberRisk: 39, violentRisk: 74, organizedTheftRisk: 60 },
      { month: "Dec '26", cyberRisk: 41, violentRisk: 77, organizedTheftRisk: 63 }
    ]
  };

  const activeForecast = districtForecasts[selectedDistrictId] || districtForecasts["bengaluru"];

  // Filter anomalous incidents from data
  const anomalies = mockIncidents.filter(i => i.isAnomaly);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="predictive-analytics-viewport">
      {/* LEFT COLUMN: Controls & Anomaly Alerts feed */}
      <div className="xl:col-span-4 flex flex-col space-y-4 h-[640px]" id="anomalies-alerts-panel">
        {/* District forecast selectors */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex flex-col backdrop-blur-md">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-purple-400" />
              <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-100">Predictive Hub</h2>
            </div>
            <span className="text-[9px] font-mono text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-900">
              KSP NeuroLink
            </span>
          </div>

          <p className="text-[10px] text-slate-400 mb-3">
            Select a designated high-risk region to forecast emerging criminological patterns using auto-regressive statistical analytics.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {karnatakaDistricts.slice(0, 4).map((district) => (
              <button
                key={district.id}
                id={`btn-forecast-district-${district.id}`}
                onClick={() => setSelectedDistrictId(district.id)}
                className={`p-2 rounded text-left border transition-all ${
                  selectedDistrictId === district.id
                    ? "bg-purple-950/40 border-purple-500/50 text-slate-200"
                    : "bg-slate-950/40 border-slate-900/80 hover:bg-slate-900/50 text-slate-400"
                }`}
              >
                <span className="text-xs font-semibold block truncate">{district.name}</span>
                <span className="text-[9px] font-mono text-slate-500">Risk Base: {district.riskScore}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cognitive Anomaly alerts feed */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex-1 flex flex-col min-h-0 backdrop-blur-md" id="anomaly-feed-panel">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <AlertOctagon className="w-5 h-5 text-rose-500 animate-pulse" />
              <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-100">Anomalous Threats</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 bg-slate-800 rounded">
              High Deviation
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {anomalies.map((anomaly) => (
              <div
                key={anomaly.id}
                id={`anomaly-card-${anomaly.id}`}
                className="bg-slate-950 border border-red-950 p-3 rounded-lg flex flex-col justify-between space-y-2 relative overflow-hidden"
              >
                {/* Visual warning background bar */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-rose-500" />
                
                <div className="flex items-start justify-between pl-1">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-rose-400 font-bold bg-rose-950/40 px-1.5 py-0.5 rounded border border-rose-900/60 uppercase">
                      Anomaly Detected
                    </span>
                    <h4 className="text-xs font-bold text-slate-200 mt-1">{anomaly.title}</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                    {anomaly.id}
                  </span>
                </div>

                <div className="pl-1 text-[10px] text-slate-400 space-y-1.5">
                  <p className="leading-relaxed">
                    <strong className="text-slate-300">Observation: </strong>
                    {anomaly.description.slice(0, 100)}...
                  </p>
                  <div className="p-1.5 bg-rose-950/15 border border-rose-900/30 rounded text-[9px] text-rose-300 font-mono leading-tight">
                    <span className="font-bold">DEVIATION REASON: </span>
                    {anomaly.anomalyReason}
                  </div>
                </div>

                <div className="pl-1 flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                  <span>Loc: {anomaly.district}</span>
                  <span>Score: {anomaly.riskScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CENTER & RIGHT COLUMN: Advanced analytical graphs */}
      <div className="xl:col-span-8 flex flex-col space-y-4" id="predictive-charts-container">
        {/* Graph 1: Socio-economic correlation chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 backdrop-blur-md" id="socio-economic-correlation">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-800">
            <div className="space-y-0.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Socio-Economic Correlation Layer</span>
              </h3>
              <p className="text-[10px] text-slate-500">
                Correlating Poverty Index, Unemployment Index, and Crime Risk Scores across districts.
              </p>
            </div>
            
            <div className="text-[10px] font-mono text-slate-400 flex items-center space-x-1.5 bg-slate-950 px-2 py-1 rounded border border-slate-850">
              <Database className="w-3.5 h-3.5 text-sky-400" />
              <span>Census Correlation Data (2026)</span>
            </div>
          </div>

          <div className="h-[230px] w-full" id="socio-economic-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={socioEconomicData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="#0f172a" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: "10px", fontFamily: "monospace" }} />
                <YAxis yAxisId="left" stroke="#64748b" label={{ value: 'Index %', angle: -90, position: 'insideLeft', offset: 15, fill: "#64748b", fontSize: "10px" }} style={{ fontSize: "10px" }} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" label={{ value: 'Risk Score %', angle: 90, position: 'insideRight', offset: 15, fill: "#64748b", fontSize: "10px" }} style={{ fontSize: "10px" }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#020617", borderColor: "#1e293b", borderRadius: "6px" }}
                  labelStyle={{ color: "#94a3b8", fontSize: "11px", fontWeight: "bold" }}
                  itemStyle={{ fontSize: "11px" }}
                />
                <Legend wrapperStyle={{ fontSize: "10px", marginTop: "10px" }} />
                <Bar yAxisId="left" dataKey="poverty" name="Poverty Index (%)" fill="#a855f7" radius={[4, 4, 0, 0]} opacity={0.6} />
                <Bar yAxisId="left" dataKey="unemployment" name="Unemployment (%)" fill="#fb7185" radius={[4, 4, 0, 0]} opacity={0.6} />
                <Line yAxisId="right" type="monotone" dataKey="risk" name="Aggregate Risk Score (%)" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: Spatiotemporal predictive risk forecasting chart */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 backdrop-blur-md" id="risk-forecasting">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-800">
            <div className="space-y-0.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                <LucideLineChart className="w-4 h-4 text-purple-400" />
                <span>6-Month Predictive Risk Forecasting</span>
              </h3>
              <p className="text-[10px] text-slate-500">
                AI-driven forecast modelling risk parameters for <span className="text-purple-400 font-bold">{activeDistrict.name}</span>.
              </p>
            </div>

            <div className="text-[10px] font-mono text-slate-400 flex items-center space-x-1.5 bg-slate-950 px-2 py-1 rounded border border-slate-850">
              <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
              <span>Statistical Auto-Regression</span>
            </div>
          </div>

          <div className="h-[210px] w-full" id="forecasting-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeForecast} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="#0f172a" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: "10px", fontFamily: "monospace" }} />
                <YAxis stroke="#64748b" domain={[0, 100]} style={{ fontSize: "10px" }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#020617", borderColor: "#1e293b", borderRadius: "6px" }}
                  labelStyle={{ color: "#94a3b8", fontSize: "11px", fontWeight: "bold" }}
                  itemStyle={{ fontSize: "11px" }}
                />
                <Legend wrapperStyle={{ fontSize: "10px", marginTop: "5px" }} />
                <Line type="monotone" dataKey="cyberRisk" name="Cyber Crime Risk (%)" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 3.5 }} />
                <Line type="monotone" dataKey="violentRisk" name="Violent Threat Risk (%)" stroke="#ec4899" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="organizedTheftRisk" name="Organized Theft Risk (%)" stroke="#eab308" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
