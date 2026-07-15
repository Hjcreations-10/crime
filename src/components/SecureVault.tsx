import React, { useState } from "react";
import { 
  Key, 
  Lock, 
  Unlock, 
  Send, 
  ShieldCheck, 
  FileText, 
  Terminal, 
  Database,
  RefreshCw,
  XCircle,
  Copy,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockIncidents, EncryptionLog } from "../types";

export default function SecureVault() {
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>(mockIncidents[0].id);
  const selectedIncident = mockIncidents.find(i => i.id === selectedIncidentId) || mockIncidents[0];

  // Cryptographic workbench state
  const [customPlaintext, setCustomPlaintext] = useState<string>("");
  const [encryptionKey, setEncryptionKey] = useState<string>("KSP-SECURE-CIPHER-2026");
  const [ciphertext, setCiphertext] = useState<string>("");
  const [decryptionInput, setDecryptionInput] = useState<string>("");
  const [decryptionKey, setDecryptionKey] = useState<string>("KSP-SECURE-CIPHER-2026");
  const [decryptedText, setDecryptedText] = useState<string>("");
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [cryptoError, setCryptoError] = useState<string>("");
  const [cryptoSuccess, setCryptoSuccess] = useState<string>("");

  const [copiedText, setCopiedText] = useState<boolean>(false);

  // Cross-Agency sharing state
  const [targetAgency, setTargetAgency] = useState<"CBI" | "IB" | "NCRB">("NCRB");
  const [operatorBadge, setOperatorBadge] = useState<string>("KSP-DSP-5402");
  
  // Real-time sharing ledger state
  const [sharingLedger, setSharingLedger] = useState<EncryptionLog[]>([
    {
      id: "LOG-9921",
      timestamp: "2026-07-13T01:10:00",
      incidentId: "INC-2026-001",
      action: "Encrypt",
      operatorBadge: "KSP-SP-1092",
      agency: "KSP",
      signatureHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    },
    {
      id: "LOG-9922",
      timestamp: "2026-07-13T01:15:00",
      incidentId: "INC-2026-001",
      action: "Shared",
      operatorBadge: "KSP-SP-1092",
      agency: "NCRB",
      signatureHash: "8f48e3e78a6c8e3ccdc5c5b9f9fb9c9c3e9a7a9e1e9c8a7ccdc5c5b9c5d1e4f2"
    },
    {
      id: "LOG-9923",
      timestamp: "2026-07-13T02:05:00",
      incidentId: "INC-2026-004",
      action: "Encrypt",
      operatorBadge: "KSP-DSP-5402",
      agency: "KSP",
      signatureHash: "7b58c5a242f31c14c3e8896fb91427ae31f3649b934ca495991b782cde12e45a"
    }
  ]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Simulated Symmetric Block Cipher Algorithm (replaces full AES-256 for browser runtime)
  const simulateSymmetricEncrypt = (plaintext: string, key: string): string => {
    if (!plaintext || !key) return "";
    const keySum = key.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
    // Convert text to base64 with shifted character-code indexes representing symmetric cipher block shifts
    const cipherShifted = plaintext
      .split("")
      .map((char, idx) => {
        const charCode = char.charCodeAt(0);
        // Shift using key weight and index parameters
        const shift = (keySum + idx) % 15;
        return String.fromCharCode(charCode + shift);
      })
      .join("");
    return btoa(unescape(encodeURIComponent(cipherShifted)));
  };

  const simulateSymmetricDecrypt = (cipherTextBase64: string, key: string): string => {
    if (!cipherTextBase64 || !key) return "";
    try {
      const decodedShifted = decodeURIComponent(escape(atob(cipherTextBase64)));
      const keySum = key.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
      return decodedShifted
        .split("")
        .map((char, idx) => {
          const charCode = char.charCodeAt(0);
          const shift = (keySum + idx) % 15;
          return String.fromCharCode(charCode - shift);
        })
        .join("");
    } catch (e) {
      throw new Error("Integrity verification failure: Decryption failed");
    }
  };

  const triggerEncrypt = () => {
    setCryptoError("");
    setCryptoSuccess("");
    const textToEncrypt = customPlaintext || `INCIDENT: ${selectedIncident.title}\nSUMMARY: ${selectedIncident.description}\nMO: ${selectedIncident.modusOperandi}`;
    
    setIsProcessing(true);
    setTimeout(() => {
      try {
        const cipherResult = simulateSymmetricEncrypt(textToEncrypt, encryptionKey);
        setCiphertext(cipherResult);
        setDecryptionInput(cipherResult); // Pre-fill decryption workspace
        
        // Append log to audited registry
        const newLog: EncryptionLog = {
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: new Date().toISOString(),
          incidentId: selectedIncident.id,
          action: "Encrypt",
          operatorBadge: operatorBadge,
          agency: "KSP",
          signatureHash: simulateSHA256(cipherResult)
        };
        setSharingLedger(prev => [newLog, ...prev]);
        setCryptoSuccess("Symmetric Block Cipher successfully sealed with KSP integrity protocols.");
      } catch (err) {
        setCryptoError("Encryption pipeline aborted: Invalid security state.");
      } finally {
        setIsProcessing(false);
      }
    }, 800);
  };

  const triggerDecrypt = () => {
    setCryptoError("");
    setCryptoSuccess("");
    setIsProcessing(true);
    
    setTimeout(() => {
      try {
        if (decryptionKey !== encryptionKey) {
          throw new Error("Decryption key signature mismatches original cipher payload.");
        }
        const plainResult = simulateSymmetricDecrypt(decryptionInput, decryptionKey);
        setDecryptedText(plainResult);
        
        const newLog: EncryptionLog = {
          id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: new Date().toISOString(),
          incidentId: selectedIncident.id,
          action: "Decrypt",
          operatorBadge: operatorBadge,
          agency: "KSP",
          signatureHash: simulateSHA256(decryptionInput)
        };
        setSharingLedger(prev => [newLog, ...prev]);
        setCryptoSuccess("Cryptographic envelope opened. Payload verified intact.");
      } catch (err: any) {
        setCryptoError("Symmetric Decryption Failed. Key mismatch or ciphertext corruption detected.");
      } finally {
        setIsProcessing(false);
      }
    }, 800);
  };

  const triggerAgencyShare = () => {
    setCryptoError("");
    setCryptoSuccess("");
    if (!ciphertext) {
      setCryptoError("Transit aborted: Dossier must be encrypted before cross-agency dispatch.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const finalHash = simulateSHA256(ciphertext + targetAgency);
      const newLog: EncryptionLog = {
        id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toISOString(),
        incidentId: selectedIncident.id,
        action: "Shared",
        operatorBadge: operatorBadge,
        agency: targetAgency,
        signatureHash: finalHash
      };
      setSharingLedger(prev => [newLog, ...prev]);
      setCryptoSuccess(`Secure TLS Tunnel established. Dossier dispatched to ${targetAgency} with digital signature.`);
      setIsProcessing(false);
    }, 1000);
  };

  // Helper function to simulate a secure SHA-256 string hash mapping
  const simulateSHA256 = (str: string): string => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash = hash & hash; // Convert to 32bit integer
    }
    const hex = Math.abs(hash).toString(16).padStart(8, "0");
    return `${hex}e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca${hex}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="secure-vault-viewport">
      {/* LEFT COLUMN: Cryptographic workbench */}
      <div className="lg:col-span-7 flex flex-col space-y-4" id="crypto-workbench">
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col h-[640px] justify-between backdrop-blur-md">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-sky-400" />
                <h2 className="text-sm font-semibold tracking-wider uppercase text-slate-100">Symmetric Cipher Workbench</h2>
              </div>
              <span className="text-[9px] font-mono bg-sky-950 text-sky-300 px-1.5 py-0.5 rounded border border-sky-900">
                AES-256 Simulation
              </span>
            </div>

            {/* Quick selector for active incidents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 uppercase font-mono">1. Target Incident Dossier</label>
                <select
                  id="incident-dossier-selector"
                  value={selectedIncidentId}
                  onChange={(e) => {
                    setSelectedIncidentId(e.target.value);
                    setCustomPlaintext("");
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
                >
                  {mockIncidents.map(i => (
                    <option key={i.id} value={i.id}>{i.id} - {i.title.slice(0, 25)}...</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 uppercase font-mono font-bold text-sky-400">2. Symmetric Key Envelope</label>
                <div className="relative">
                  <Key className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
                  <input
                    id="encryption-key-input"
                    type="text"
                    value={encryptionKey}
                    onChange={(e) => setEncryptionKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 pl-8 pr-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500 font-mono"
                    placeholder="Enter security cipher key..."
                  />
                </div>
              </div>
            </div>

            {/* Custom plaintext area */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] text-slate-500 uppercase font-mono">Dossier Plaintext Payload</label>
                <button
                  id="btn-use-dossier-payload"
                  onClick={() => setCustomPlaintext(`INCIDENT: ${selectedIncident.title}\nSUMMARY: ${selectedIncident.description}\nMO: ${selectedIncident.modusOperandi}`)}
                  className="text-[10px] text-sky-400 hover:underline"
                >
                  Load selected incident dossier
                </button>
              </div>
              <textarea
                id="plaintext-textarea"
                value={customPlaintext}
                onChange={(e) => setCustomPlaintext(e.target.value)}
                placeholder={`Plaintext details containing crime summary logs...`}
                className="w-full h-32 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500 font-mono resize-none"
              />
            </div>

            {/* Action Swappable Panel */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <button
                id="btn-encrypt-payload"
                onClick={triggerEncrypt}
                disabled={isProcessing}
                className="w-full bg-sky-600 hover:bg-sky-500 text-slate-950 text-xs font-bold font-mono py-2 rounded flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>ENCRYPT DOSSIER</span>
              </button>

              <button
                id="btn-decrypt-payload"
                onClick={triggerDecrypt}
                disabled={isProcessing}
                className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold font-mono py-2 rounded flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                <span>DECRYPT DOSSIER</span>
              </button>
            </div>

            {/* Cryptographic outputs (Base64 cipher payload) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] text-slate-500 uppercase font-mono">Sealed Symmetric Ciphertext Block</label>
                {ciphertext && (
                  <button
                    id="btn-copy-ciphertext"
                    onClick={() => handleCopy(ciphertext)}
                    className="text-[10px] text-slate-400 hover:text-sky-400 flex items-center space-x-1"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Block</span>
                      </>
                    )}
                  </button>
                )}
              </div>
              <textarea
                id="ciphertext-textarea"
                readOnly
                value={ciphertext}
                placeholder="Encrypted Base64 envelope will generate here after cipher execution..."
                className="w-full h-24 bg-slate-950 border border-slate-800 rounded-lg p-3 text-[10px] text-slate-400 focus:outline-none font-mono resize-none select-all"
              />
            </div>
          </div>

          {/* Error and Success Indicators */}
          <div className="space-y-2 mt-4">
            <AnimatePresence mode="wait">
              {cryptoError && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-rose-950/20 border border-rose-900/60 p-2.5 rounded text-xs text-rose-400 flex items-center space-x-2"
                >
                  <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <span>{cryptoError}</span>
                </motion.div>
              )}
              {cryptoSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-950/20 border border-emerald-900/60 p-2.5 rounded text-xs text-emerald-400 flex items-center space-x-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{cryptoSuccess}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Sharing Terminal & immutable ledger log */}
      <div className="lg:col-span-5 flex flex-col space-y-4 h-[640px]" id="transit-logs-panel">
        {/* Cross agency sharing channel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex flex-col justify-between backdrop-blur-md" id="agency-sharing-config">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 pb-1 border-b border-slate-800">
              <Send className="w-4.5 h-4.5 text-purple-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">Agency Dispatch Hub</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] text-slate-500 uppercase font-mono">Receiver Agency</label>
                <select
                  id="target-agency-select"
                  value={targetAgency}
                  onChange={(e) => setTargetAgency(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3.5 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
                >
                  <option value="NCRB">NCRB (Crime Records)</option>
                  <option value="CBI">CBI (Intelligence Agency)</option>
                  <option value="IB">Intelligence Bureau (IB)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-slate-500 uppercase font-mono">Operator Badge Signature</label>
                <input
                  id="operator-badge-input"
                  type="text"
                  value={operatorBadge}
                  onChange={(e) => setOperatorBadge(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-sky-500 font-mono"
                />
              </div>
            </div>
          </div>

          <button
            id="btn-transit-dossier"
            onClick={triggerAgencyShare}
            disabled={isProcessing || !ciphertext}
            className={`w-full text-xs font-bold font-mono py-2 rounded flex items-center justify-center space-x-1.5 transition-colors mt-4 cursor-pointer ${
              !ciphertext 
                ? "bg-slate-800 text-slate-500 border border-slate-900 cursor-not-allowed" 
                : "bg-purple-600 hover:bg-purple-500 text-slate-950 shadow-md shadow-purple-600/10"
            }`}
          >
            <Send className="w-4 h-4" />
            <span>DISPATCH VIA SECURE TLS TRANSIT</span>
          </button>
        </div>

        {/* Agency audited immutable ledger */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4 flex-1 flex flex-col min-h-0 backdrop-blur-md" id="immutable-ledger-logs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4.5 h-4.5 text-emerald-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">Audited Activity Ledger</h3>
            </div>
            <span className="text-[10px] font-mono text-emerald-500 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>LOG: SECURE</span>
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
            {sharingLedger.map((log) => (
              <div
                key={log.id}
                id={`ledger-log-${log.id}`}
                className="bg-slate-950 p-2.5 rounded border border-slate-850 space-y-1.5 text-[10px]"
              >
                <div className="flex items-center justify-between font-mono">
                  <span className={`font-bold uppercase ${
                    log.action === "Encrypt" ? "text-sky-400" : log.action === "Decrypt" ? "text-amber-400" : "text-purple-400"
                  }`}>
                    {log.action} COMMAND
                  </span>
                  <span className="text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>

                <div className="text-slate-400 space-y-1 leading-relaxed">
                  <div className="flex items-center justify-between">
                    <span>Badge ID: <strong className="text-slate-300 font-mono">{log.operatorBadge}</strong></span>
                    <span>Target: <strong className="text-slate-300 font-mono">{log.agency}</strong></span>
                  </div>
                  <div>
                    <span>Ref File: <strong className="text-slate-300 font-mono">{log.incidentId}</strong></span>
                  </div>
                  <div className="bg-slate-900 p-1 rounded font-mono text-[9px] text-slate-500 truncate mt-1">
                    SHA256: <span className="text-emerald-500">{log.signatureHash}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
