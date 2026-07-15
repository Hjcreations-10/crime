import React, { useState } from "react";
import { 
  FileText, 
  Brain, 
  Download, 
  RefreshCw, 
  ShieldCheck, 
  AlertTriangle,
  ChevronRight,
  Terminal,
  Printer,
  Image,
  Sparkles,
  Sliders,
  Maximize2,
  ShieldAlert,
  Cpu,
  Layers,
  Trash2,
  Clock,
  CheckCircle,
  Camera,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { karnatakaDistricts } from "../types";

export default function AIReportGenerator() {
  // Navigation: "dossier" | "sketcher"
  const [activeCopilotTab, setActiveCopilotTab] = useState<"dossier" | "sketcher">("dossier");

  // DOSSIER STATES (Criminological Intelligence Brief)
  const [category, setCategory] = useState<string>("Cyber Crime");
  const [district, setDistrict] = useState<string>("Bengaluru City");
  const [suspect, setSuspect] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);
  const [generatedReport, setGeneratedReport] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // SKETCHER STATES (Forensic Evidence Visualizer)
  const [sketchPrompt, setSketchPrompt] = useState<string>("");
  const [imageSize, setImageSize] = useState<"1K" | "2K" | "4K">("1K");
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "3:4" | "9:16">("1:1");
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [imageGenerationSteps, setImageGenerationSteps] = useState<string[]>([]);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string>("");
  const [imageError, setImageError] = useState<string>("");

  // Simulated list of historical forensic images for visual richness
  const [recentSketches, setRecentSketches] = useState<Array<{
    id: string;
    prompt: string;
    url: string;
    size: string;
    ratio: string;
    timestamp: string;
  }>>([
    {
      id: "SK-901",
      prompt: "Bengaluru central bank server node, glowing red alert locks, sleek command terminals, hyper-detailed cyberpunk aesthetic.",
      url: "https://picsum.photos/seed/kspnode/600/600",
      size: "2K",
      ratio: "1:1",
      timestamp: "Today, 02:40 IST"
    },
    {
      id: "SK-902",
      prompt: "Standard police forensic line-art drawing of suspect: mid-30s male, sharp eyes, stubble beard, hooded tactical rain jacket.",
      url: "https://picsum.photos/seed/kspsuspect/600/600",
      size: "1K",
      ratio: "1:1",
      timestamp: "Yesterday, 18:15 IST"
    }
  ]);

  // DOSSIER GENERATION HANDLER
  const runAIGeneration = async () => {
    if (!details.trim()) {
      setErrorMessage("Operational incident description cannot be empty.");
      return;
    }

    setErrorMessage("");
    setGeneratedReport("");
    setIsGenerating(true);
    setGenerationSteps([]);

    const steps = [
      "Establishing connection to KSP SCRB Central mainframe database...",
      "Extracting suspect modus operandi (MO) signatures...",
      "Parsing legal parameters of the modern Bharatiya Nyaya Sanhita (BNS)...",
      "Assembling context token streams for Gemini 3.5 Flash...",
      "Analyzing syndicate cross-affiliations and compiling intelligence brief..."
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setGenerationSteps(prev => [...prev, step]);
      }, idx * 500);
    });

    try {
      const response = await fetch("/api/gemini/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, district, suspect, details }),
      });

      const data = await response.json();

      if (data.success) {
        setTimeout(() => {
          setGeneratedReport(data.report);
          setIsGenerating(false);
        }, 2800);
      } else {
        throw new Error(data.error || "Generation pipeline failed.");
      }
    } catch (err: any) {
      setTimeout(() => {
        setErrorMessage(err.message || "Could not communicate with the KSP AI engine.");
        setIsGenerating(false);
      }, 2800);
    }
  };

  // SKETCHER GENERATION HANDLER (Using gemini-3-pro-image-preview)
  const runImageGeneration = async () => {
    if (!sketchPrompt.trim()) {
      setImageError("Forensic reconnaissance description cannot be empty.");
      return;
    }

    setImageError("");
    setGeneratedImageUrl("");
    setIsGeneratingImage(true);
    setImageGenerationSteps([]);

    const steps = [
      "Initializing high-fidelity neural imaging matrix...",
      `Allocating GPU voxel clusters for premium ${imageSize} render payload...`,
      "Translating tactical description structures to visual prompts...",
      "Accessing gemini-3-pro-image-preview pipeline...",
      "Reconstructing volumetric atmospheric parameters...",
      "Injecting hyper-detailed law-enforcement vector details...",
      "Compiling 16-bit PNG asset stream..."
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setImageGenerationSteps(prev => [...prev, step]);
      }, idx * 400);
    });

    try {
      const response = await fetch("/api/gemini/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: sketchPrompt,
          size: imageSize,
          aspectRatio: aspectRatio
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTimeout(() => {
          setGeneratedImageUrl(data.image);
          setIsGeneratingImage(false);
          
          // Append to local history list for real-time responsiveness
          const newSketch = {
            id: `SK-${Math.floor(100 + Math.random() * 900)}`,
            prompt: sketchPrompt,
            url: data.image,
            size: imageSize,
            ratio: aspectRatio,
            timestamp: "Just now"
          };
          setRecentSketches(prev => [newSketch, ...prev]);
        }, 3000);
      } else {
        throw new Error(data.error || "Forensic image generation failed.");
      }
    } catch (err: any) {
      setTimeout(() => {
        setImageError(err.message || "Failed to contact gemini-3-pro-image-preview pipeline.");
        setIsGeneratingImage(false);
      }, 3000);
    }
  };

  const downloadReportFile = () => {
    if (!generatedReport) return;
    const blob = new Blob([generatedReport], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `KSP-SCRB-REPORT-${category.replace(" ", "-")}-${new Date().toISOString().slice(0,10)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadImageFile = (imgUrl: string, promptText: string) => {
    if (!imgUrl) return;
    const link = document.createElement("a");
    link.href = imgUrl;
    link.download = `KSP-FORENSIC-EVIDENCE-${promptText.slice(0, 20).replace(/\s+/g, "-")}-${imageSize}.png`;
    link.click();
  };

  // Custom visual markdown formatter to convert raw text into highly polished styled boxes
  const renderPolishedReport = (text: string) => {
    const lines = text.split("\n");
    return (
      <div className="space-y-4 font-sans text-sm text-slate-300">
        {lines.map((line, idx) => {
          if (line.startsWith("# ")) {
            return (
              <h1 key={idx} className="text-base font-bold text-slate-100 tracking-wider border-b border-slate-800 pb-2.5 uppercase mt-6 first:mt-0 font-mono flex items-center space-x-2">
                <span className="w-1.5 h-4 bg-sky-500 rounded"></span>
                <span>{line.substring(2)}</span>
              </h1>
            );
          }
          if (line.startsWith("## ")) {
            return (
              <h2 key={idx} className="text-xs font-semibold text-sky-400 tracking-wider uppercase mt-4 flex items-center space-x-1.5 border-l-2 border-sky-500 pl-2.5">
                <span>{line.substring(3)}</span>
              </h2>
            );
          }
          if (line.startsWith("### ")) {
            return (
              <h3 key={idx} className="text-xs font-bold text-slate-200 mt-2 font-mono">
                {line.substring(4)}
              </h3>
            );
          }
          if (line.startsWith("**") && line.endsWith("**")) {
            return (
              <p key={idx} className="text-[10px] font-mono font-bold text-slate-400 uppercase mt-2">
                {line.replace(/\*\*/g, "")}
              </p>
            );
          }
          if (line.trim() === "---") {
            return <hr key={idx} className="border-slate-800 my-4" />;
          }
          if (line.startsWith("- ") || line.startsWith("* ")) {
            return (
              <div key={idx} className="flex items-start space-x-2.5 pl-2 text-xs text-slate-300">
                <ChevronRight className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5 animate-pulse" />
                <span>{line.substring(2)}</span>
              </div>
            );
          }
          if (line.trim()) {
            return (
              <p key={idx} className="leading-relaxed text-xs text-slate-400">
                {line}
              </p>
            );
          }
          return null;
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col space-y-6" id="ai-generator-workspace">
      
      {/* SECTION SELECTOR HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-900/60 border border-slate-800 rounded-xl p-3 gap-3 backdrop-blur-md shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
            <Brain className="w-5 h-5 text-sky-400 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest font-mono">KSP COGNITIVE AI TERMINAL</h2>
            <p className="text-[10px] text-slate-400 font-mono">Operational Tactical Support Suite</p>
          </div>
        </div>

        {/* Dual Mode Switch */}
        <div className="bg-slate-950 border border-slate-800 p-1 rounded-lg flex items-center space-x-1">
          <button
            id="copilot-tab-btn-dossier"
            onClick={() => setActiveCopilotTab("dossier")}
            className={`flex items-center space-x-2 px-4 py-1.5 rounded-md text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
              activeCopilotTab === "dossier"
                ? "bg-sky-500 text-slate-950 font-bold shadow-sm shadow-sky-500/10"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CASE DOSSIER ANALYST</span>
          </button>
          
          <button
            id="copilot-tab-btn-sketcher"
            onClick={() => setActiveCopilotTab("sketcher")}
            className={`flex items-center space-x-2 px-4 py-1.5 rounded-md text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
              activeCopilotTab === "sketcher"
                ? "bg-purple-500 text-slate-950 font-bold shadow-sm shadow-purple-500/10"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Image className="w-3.5 h-3.5" />
            <span>FORENSIC SCENE SKETCHER</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* VIEW 1: DOSSIER BRIEF GENERATOR */}
        {activeCopilotTab === "dossier" && (
          <motion.div
            key="dossier-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* LEFT COLUMN: Input form details */}
            <div className="lg:col-span-5 flex flex-col space-y-4" id="report-input-form">
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 h-[640px] flex flex-col justify-between backdrop-blur-md shadow-xl">
                <div className="space-y-4">
                  {/* Header Title */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Brain className="w-5 h-5 text-sky-400" />
                      <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-100 font-mono">Dossier Builder</h3>
                    </div>
                    <span className="text-[9px] font-mono bg-sky-950 text-sky-300 px-2 py-0.5 rounded border border-sky-900">
                      Gemini 3.5 Flash
                    </span>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Input raw, fragmented dispatch logs or field notes. KSP's AI analysis engine will auto-structure an official state-wide criminological case intelligence brief.
                  </p>

                  {/* Classification Category & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-mono">Crime Category</label>
                      <select
                        id="generator-category-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
                      >
                        <option value="Cyber Crime">Cyber Crime</option>
                        <option value="Narcotics">Narcotics</option>
                        <option value="Violent Crime">Violent Crime</option>
                        <option value="Financial Fraud">Financial Fraud</option>
                        <option value="Organized Theft">Organized Theft</option>
                        <option value="Smuggling">Smuggling</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-mono">Target District</label>
                      <select
                        id="generator-district-select"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
                      >
                        {karnatakaDistricts.map(d => (
                          <option key={d.id} value={d.name}>{d.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Suspect Info (Optional) */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-500 uppercase font-mono">Offender/Suspect Profile (Alias, Gang)</label>
                    <input
                      id="generator-suspect-input"
                      type="text"
                      placeholder="e.g. Aditya 'Spike' Hegde (Neon Shadow Gang)"
                      value={suspect}
                      onChange={(e) => setSuspect(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  {/* Narrative Notes */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] text-slate-500 uppercase font-mono">Operational Narrative Notes</label>
                      <button
                        id="btn-load-incident-notes"
                        onClick={() => setDetails(
                          `Target hijacked database node using symmetric encryption exploit. Split funds into micro-wallets using decentralized ledger to convert to stablecoins. Spurned cyber firewall alerts using derived keys within 12 seconds.`
                        )}
                        className="text-[10px] text-sky-400 hover:underline hover:text-sky-300 font-mono"
                      >
                        Sample Anomaly Notes
                      </button>
                    </div>
                    <textarea
                      id="generator-narrative-textarea"
                      placeholder="Enter raw incident notes, modus operandi descriptors, or field statements..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full h-44 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500 resize-none font-mono"
                    />
                  </div>
                </div>

                {/* Execution triggers */}
                <div className="space-y-3">
                  {errorMessage && (
                    <div className="bg-rose-950/20 border border-rose-900/60 p-2.5 rounded text-xs text-rose-400 flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    id="btn-trigger-ai-briefing"
                    onClick={runAIGeneration}
                    disabled={isGenerating}
                    className={`w-full py-2.5 rounded font-mono text-xs font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                      isGenerating 
                        ? "bg-slate-850 text-slate-500 border border-slate-900 cursor-not-allowed" 
                        : "bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md shadow-sky-500/10"
                    }`}
                  >
                    <Brain className={`w-4 h-4 ${isGenerating ? "animate-spin animate-infinite duration-1000" : ""}`} />
                    <span>{isGenerating ? "Analyzing State Data..." : "Generate Case Intelligence Dossier"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Output display */}
            <div className="lg:col-span-7 flex flex-col space-y-4" id="ai-dossier-output-container">
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 h-[640px] flex flex-col justify-between backdrop-blur-md relative overflow-hidden shadow-xl">
                
                {/* Generation Scanning screen */}
                <AnimatePresence>
                  {isGenerating && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-slate-950/95 z-10 flex flex-col justify-center items-center p-8 border border-slate-800 rounded-lg"
                    >
                      <div className="w-16 h-16 rounded-full border-t-2 border-r-2 border-sky-500 animate-spin flex items-center justify-center mb-6">
                        <Terminal className="w-6 h-6 text-sky-400" />
                      </div>
                      
                      <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-200 animate-pulse mb-4">
                        KSP Cognitive Analysis in progress
                      </h3>

                      <div className="space-y-1.5 w-full max-w-sm text-[10px] font-mono text-slate-500 text-center">
                        {generationSteps.map((step, idx) => (
                          <div key={idx} className="flex items-center justify-center space-x-1.5 text-sky-400">
                            <span className="text-[8px] opacity-50">&gt;&gt;</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Empty State placeholder */}
                {!generatedReport && !isGenerating && (
                  <div className="flex-1 flex flex-col justify-center items-center text-slate-500 p-8 select-none">
                    <FileText className="w-16 h-16 stroke-[1] text-slate-700 mb-4" />
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      Dossier Terminal Standby
                    </h3>
                    <p className="text-[10px] text-slate-500 text-center max-w-xs leading-relaxed">
                      Fill the raw narrative report fields and invoke the KSP Cognitive Co-Pilot to generate a standardized legal analysis document.
                    </p>
                  </div>
                )}

                {/* Generated intelligence report container */}
                {generatedReport && (
                  <div className="flex-1 flex flex-col min-h-0 space-y-4">
                    <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 flex-shrink-0">
                      <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest flex items-center space-x-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Case Intelligence Dossier Sealed</span>
                      </span>

                      <div className="flex items-center space-x-2">
                        <button
                          id="btn-print-report"
                          onClick={() => window.print()}
                          className="p-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                          title="Print Case File"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          id="btn-download-report"
                          onClick={downloadReportFile}
                          className="px-3 py-1.5 bg-sky-500 text-slate-950 font-bold font-mono text-[10px] rounded hover:bg-sky-400 flex items-center space-x-1 transition-all cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>EXPORT DOSSIER (.TXT)</span>
                        </button>
                      </div>
                    </div>

                    {/* Parsed styled view scrolling */}
                    <div className="flex-1 overflow-y-auto pr-1 pb-4 scrollbar-thin scrollbar-thumb-slate-850" id="formatted-dossier-report">
                      <div className="bg-slate-950/40 border border-slate-850 p-5 rounded-lg border-t-2 border-t-sky-500">
                        {renderPolishedReport(generatedReport)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: FORENSIC SCENE SKETCHER (Using gemini-3-pro-image-preview) */}
        {activeCopilotTab === "sketcher" && (
          <motion.div
            key="sketcher-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* LEFT COLUMN: Controls & Prompt input */}
            <div className="lg:col-span-5 flex flex-col space-y-4" id="sketcher-input-form">
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 h-[640px] flex flex-col justify-between backdrop-blur-md shadow-xl">
                <div className="space-y-4">
                  {/* Header Title */}
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Camera className="w-5 h-5 text-purple-400" />
                      <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-100 font-mono">Evidence Sketcher</h3>
                    </div>
                    <span className="text-[9px] font-mono bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-900">
                      Gemini 3 Pro Image
                    </span>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Generate high-fidelity forensic reconstructions, suspect composite drawings, or cybercrime network diagram sketches based on field descriptions.
                  </p>

                  {/* SPECIFY IMAGE SIZE & ASPECT RATIO */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Size Selector (Affordance for 1K, 2K, 4K) */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-500 uppercase font-mono block">Image Size Resolution</label>
                      <div className="grid grid-cols-3 gap-1.5 bg-slate-950 border border-slate-800 p-1 rounded-md">
                        {(["1K", "2K", "4K"] as const).map((size) => (
                          <button
                            key={size}
                            id={`btn-size-${size}`}
                            type="button"
                            onClick={() => setImageSize(size)}
                            className={`py-1 text-[10px] font-mono font-bold rounded cursor-pointer transition-all ${
                              imageSize === size
                                ? "bg-purple-500 text-slate-950 font-black shadow"
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Aspect Ratio Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-500 uppercase font-mono block">Aspect Ratio</label>
                      <select
                        id="sketcher-aspect-ratio"
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-purple-500"
                      >
                        <option value="1:1">1:1 (Square)</option>
                        <option value="16:9">16:9 (Landscape)</option>
                        <option value="3:4">3:4 (Portrait)</option>
                        <option value="9:16">9:16 (Vertical)</option>
                      </select>
                    </div>
                  </div>

                  {/* Narrative Notes */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] text-slate-500 uppercase font-mono">Forensic Description / Prompt</label>
                    </div>
                    <textarea
                      id="sketcher-prompt-textarea"
                      placeholder="Describe the suspect, crime scene evidence, cyber hack diagram, or stolen vehicle..."
                      value={sketchPrompt}
                      onChange={(e) => setSketchPrompt(e.target.value)}
                      className="w-full h-36 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-purple-500 resize-none font-mono"
                    />
                  </div>

                  {/* Sample prompt quick loaders */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase font-mono block">Sample Forensic Cases</span>
                    <div className="grid grid-cols-1 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSketchPrompt("Standard police forensic line-art composite sketch of a male suspect: mid-30s, sharp chin, short cropped dark hair, thin scar near left eyebrow, wearing black sports collared jersey, clinical police file presentation.")}
                        className="text-left text-[9px] text-purple-400 hover:text-purple-300 bg-slate-950/60 hover:bg-slate-950 border border-slate-850 p-1.5 rounded truncate font-mono"
                      >
                        Case #1: Suspect Composite Sketch
                      </button>
                      <button
                        type="button"
                        onClick={() => setSketchPrompt("Cyber security data center server rack under high-voltage digital attack, neon red warning arrays flashing across console, server cables sparkling, hyper-detailed high-tech photography, dark atmosphere.")}
                        className="text-left text-[9px] text-purple-400 hover:text-purple-300 bg-slate-950/60 hover:bg-slate-950 border border-slate-850 p-1.5 rounded truncate font-mono"
                      >
                        Case #2: Server Ransomware Scene
                      </button>
                      <button
                        type="button"
                        onClick={() => setSketchPrompt("Atmospheric bird's-eye CCTV security camera angle: rain-soaked crossroads of Bengaluru Brigade Road at night, police patrol SUV parked with flashing blue sirens reflecting on wet asphalt, photorealistic.")}
                        className="text-left text-[9px] text-purple-400 hover:text-purple-300 bg-slate-950/60 hover:bg-slate-950 border border-slate-850 p-1.5 rounded truncate font-mono"
                      >
                        Case #3: Bengaluru CCTV Footage Capture
                      </button>
                    </div>
                  </div>
                </div>

                {/* Execution trigger */}
                <div className="space-y-3">
                  {imageError && (
                    <div className="bg-rose-950/20 border border-rose-900/60 p-2.5 rounded text-xs text-rose-400 flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                      <span>{imageError}</span>
                    </div>
                  )}

                  <button
                    id="btn-trigger-sketch-synthesis"
                    onClick={runImageGeneration}
                    disabled={isGeneratingImage}
                    className={`w-full py-2.5 rounded font-mono text-xs font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                      isGeneratingImage 
                        ? "bg-slate-850 text-slate-500 border border-slate-900 cursor-not-allowed" 
                        : "bg-purple-600 hover:bg-purple-500 text-slate-950 shadow-md shadow-purple-500/10"
                    }`}
                  >
                    <Camera className={`w-4 h-4 ${isGeneratingImage ? "animate-spin animate-infinite duration-1000" : ""}`} />
                    <span>{isGeneratingImage ? "Rendering Forensic Assets..." : `Generate High-Fidelity visual (${imageSize})`}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Output display */}
            <div className="lg:col-span-7 flex flex-col space-y-4" id="sketcher-output-container">
              <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 h-[640px] flex flex-col justify-between backdrop-blur-md relative overflow-hidden shadow-xl">
                
                {/* Generation Scanning screen */}
                <AnimatePresence>
                  {isGeneratingImage && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-slate-950/95 z-10 flex flex-col justify-center items-center p-8 border border-slate-800 rounded-lg"
                    >
                      <div className="w-16 h-16 rounded-full border-t-2 border-r-2 border-purple-500 animate-spin flex items-center justify-center mb-6">
                        <Sparkles className="w-6 h-6 text-purple-400" />
                      </div>
                      
                      <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-200 animate-pulse mb-2">
                        COMPILING FORENSIC SKETCH
                      </h3>
                      <span className="text-[10px] text-purple-400 font-mono mb-4 uppercase">
                        MODEL: GEMINI-3-PRO-IMAGE-PREVIEW • RESOLUTION: {imageSize}
                      </span>

                      <div className="space-y-1.5 w-full max-w-sm text-[10px] font-mono text-slate-500 text-center">
                        {imageGenerationSteps.map((step, idx) => (
                          <div key={idx} className="flex items-center justify-center space-x-1.5 text-purple-400">
                            <span className="text-[8px] opacity-50">&gt;&gt;</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Primary display: If image generated */}
                {generatedImageUrl ? (
                  <div className="flex-1 flex flex-col space-y-4 min-h-0">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 flex-shrink-0">
                      <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest flex items-center space-x-1.5">
                        <ShieldAlert className="w-4 h-4 text-purple-400" />
                        <span>Visual Asset Confirmed & Sealed</span>
                      </span>

                      <button
                        id="btn-download-image"
                        onClick={() => downloadImageFile(generatedImageUrl, sketchPrompt)}
                        className="px-3 py-1.5 bg-purple-500 text-slate-950 font-bold font-mono text-[10px] rounded hover:bg-purple-450 flex items-center space-x-1 transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>EXPORT EVIDENCE ({imageSize})</span>
                      </button>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center bg-slate-950/60 rounded-lg p-4 border border-slate-850 overflow-hidden relative group">
                      <img
                        src={generatedImageUrl}
                        alt="Forensic Evidence Reconstruction"
                        className="max-h-full max-w-full rounded border border-slate-800 object-contain shadow-2xl transition-transform duration-300 group-hover:scale-102"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 border border-slate-800 p-2.5 rounded font-mono text-[9px] text-slate-400 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-purple-400 block font-bold mb-1 uppercase">GENERATED EVIDENCE SPECIFICATION</span>
                        <p className="line-clamp-2 italic">"{sketchPrompt}"</p>
                      </div>
                    </div>
                  </div>
                ) : !isGeneratingImage ? (
                  // Default split view showing empty visualizer + recent sketches
                  <div className="flex-1 flex flex-col space-y-4 min-h-0">
                    {/* Upper Placeholder */}
                    <div className="flex-1 flex flex-col justify-center items-center border border-dashed border-slate-800 rounded-lg text-slate-500 p-6 select-none bg-slate-950/20">
                      <Camera className="w-12 h-12 stroke-[1] text-slate-700 mb-2" />
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Forensic Camera Ready</h4>
                      <p className="text-[10px] text-slate-500 text-center max-w-xs mt-1 leading-relaxed">
                        Specify sketch prompts and resolutions to output high-fidelity visuals using Gemini's premier image synthesis.
                      </p>
                    </div>

                    {/* Lower History Reel */}
                    <div className="h-44 border-t border-slate-800 pt-4 flex flex-col space-y-2 flex-shrink-0">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5">
                        <Layers className="w-3.5 h-3.5 text-purple-400" />
                        <span>RECENT FORENSIC SKETCHES ({recentSketches.length})</span>
                      </span>

                      <div className="grid grid-cols-2 gap-3 flex-1 min-h-0 overflow-y-auto pr-1">
                        {recentSketches.map((sk) => (
                          <div
                            key={sk.id}
                            className="bg-slate-950/60 border border-slate-850 rounded-md p-2 flex items-center space-x-3 hover:border-slate-700 transition-colors group cursor-pointer"
                            onClick={() => {
                              setSketchPrompt(sk.prompt);
                              setGeneratedImageUrl(sk.url);
                              setImageSize(sk.size as any);
                            }}
                          >
                            <img
                              src={sk.url}
                              alt="Forensic Thumbnail"
                              className="w-12 h-12 rounded object-cover border border-slate-800 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0 flex-1 flex flex-col font-mono text-[9px]">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-slate-300">{sk.id}</span>
                                <span className="text-purple-400 font-extrabold text-[8px]">{sk.size}</span>
                              </div>
                              <span className="text-slate-500 truncate mt-0.5">{sk.prompt}</span>
                              <span className="text-slate-600 text-[8px] mt-1">{sk.timestamp}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
