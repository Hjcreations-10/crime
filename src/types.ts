export interface DistrictProfile {
  id: string;
  name: string;
  regionalHQ: string;
  policeStations: string[];
  totalActiveCases: number;
  riskTrend: "rising" | "stable" | "declining";
  riskScore: number; // 0 to 100
  urbanizationRate: number; // percentage
  povertyRate: number; // percentage
  unemploymentRate: number; // percentage
  literacyRate: number; // percentage
  populationDensity: number; // per sq km
  hotspotAreas: string[];
}

export interface IncidentRecord {
  id: string;
  district: string;
  policeStation: string;
  category: "Cyber Crime" | "Narcotics" | "Organized Theft" | "Violent Crime" | "Financial Fraud" | "Smuggling";
  title: string;
  dateTime: string;
  locationName: string;
  riskScore: number;
  status: "Active" | "Investigating" | "Resolved";
  description: string;
  modusOperandi: string;
  suspectId?: string;
  victimName: string;
  latOffset: number; // Relative offset for map visualization (-50 to 50)
  lngOffset: number; // Relative offset for map visualization (-50 to 50)
  isAnomaly: boolean;
  anomalyReason?: string;
}

export interface SuspectProfile {
  id: string;
  name: string;
  alias: string;
  age: number;
  primaryMO: string;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  gangAssociation: string;
  activeCasesCount: number;
  knownContactsCount: number;
  status: "Absconding" | "In Custody" | "Under Surveillance";
  avatarColor: string;
  linkedIncidentIds: string[];
}

export interface NetworkLink {
  source: string; // suspect ID or entity name
  target: string; // suspect ID or entity name
  type: "accomplice" | "victim" | "location" | "phone" | "financial";
  strength: number; // 1 to 5
}

export interface AnomalyAlert {
  id: string;
  incidentId: string;
  title: string;
  district: string;
  timestamp: string;
  severity: "High" | "Medium";
  description: string;
}

export interface EncryptionLog {
  id: string;
  timestamp: string;
  incidentId: string;
  action: "Encrypt" | "Decrypt" | "Shared";
  operatorBadge: string;
  agency: "KSP" | "CBI" | "IB" | "NCRB";
  signatureHash: string;
}

// Initial robust mock data representing Bengaluru City, Mysuru, Mangaluru, Belagavi, Kalaburagi, Hubballi-Dharwad
export const karnatakaDistricts: DistrictProfile[] = [
  {
    id: "bengaluru",
    name: "Bengaluru City",
    regionalHQ: "Infantry Road, Bengaluru",
    policeStations: ["Koramangala PS", "Indiranagar PS", "Whitefield PS", "Cubbon Park PS", "Madiwala PS"],
    totalActiveCases: 1420,
    riskTrend: "rising",
    riskScore: 88,
    urbanizationRate: 94,
    povertyRate: 8,
    unemploymentRate: 6.2,
    literacyRate: 88.5,
    populationDensity: 4380,
    hotspotAreas: ["Koramangala Tech Hub", "Whitefield Corridor", "Outer Ring Road Area"],
  },
  {
    id: "mangaluru",
    name: "Mangaluru (Dakshina Kannada)",
    regionalHQ: "Pandeshwar, Mangaluru",
    policeStations: ["Bunder PS", "Kavoor PS", "Ullal PS", "Urwa PS"],
    totalActiveCases: 510,
    riskTrend: "rising",
    riskScore: 72,
    urbanizationRate: 62,
    povertyRate: 11,
    unemploymentRate: 5.8,
    literacyRate: 92.4,
    populationDensity: 485,
    hotspotAreas: ["Bunder Port Dockyard", "Ullal Coastline Area", "Surathkal Bypass"],
  },
  {
    id: "mysuru",
    name: "Mysuru City",
    regionalHQ: "Nazarbad, Mysuru",
    policeStations: ["Lashkar PS", "Devaraja PS", "Krishnaraja PS", "Vidyaranyapuram PS"],
    totalActiveCases: 380,
    riskTrend: "stable",
    riskScore: 45,
    urbanizationRate: 75,
    povertyRate: 14,
    unemploymentRate: 4.5,
    literacyRate: 84.1,
    populationDensity: 650,
    hotspotAreas: ["Devaraja Market Yard", "Hebbal Industrial Suburb"],
  },
  {
    id: "kalaburagi",
    name: "Kalaburagi District",
    regionalHQ: "Jagath, Kalaburagi",
    policeStations: ["Station Bazaar PS", "Chowk PS", "Raghavendra Nagar PS"],
    totalActiveCases: 640,
    riskTrend: "stable",
    riskScore: 68,
    urbanizationRate: 35,
    povertyRate: 32,
    unemploymentRate: 8.9,
    literacyRate: 65.3,
    populationDensity: 230,
    hotspotAreas: ["Station Bazaar Main", "MSK Mill Area", "Afzalpur Border Road"],
  },
  {
    id: "belagavi",
    name: "Belagavi District",
    regionalHQ: "Khade Bazar, Belagavi",
    policeStations: ["Camp PS", "Khade Bazar PS", "Shahapur PS", "Udyambag PS"],
    totalActiveCases: 490,
    riskTrend: "declining",
    riskScore: 50,
    urbanizationRate: 42,
    povertyRate: 18,
    unemploymentRate: 5.1,
    literacyRate: 74.2,
    populationDensity: 360,
    hotspotAreas: ["Udyambag Industrial Estate", "Camp Border Outpost"],
  },
  {
    id: "hubballi",
    name: "Hubballi-Dharwad City",
    regionalHQ: "Navanagar, Hubballi",
    policeStations: ["Keshwapur PS", "Town PS", "Suburban PS", "Vidyagiri PS"],
    totalActiveCases: 590,
    riskTrend: "rising",
    riskScore: 64,
    urbanizationRate: 68,
    povertyRate: 16,
    unemploymentRate: 7.0,
    literacyRate: 80.6,
    populationDensity: 410,
    hotspotAreas: ["Railway Station Road", "Gokul Road Junction", "APMC Market Yard"],
  }
];

export const mockIncidents: IncidentRecord[] = [
  {
    id: "INC-2026-001",
    district: "Bengaluru City",
    policeStation: "Koramangala PS",
    category: "Cyber Crime",
    title: "Symmetric Crypto-Ransomware Heist",
    dateTime: "2026-07-12T03:15:00",
    locationName: "Koramangala Tech Corridor, Sector 3",
    riskScore: 92,
    status: "Active",
    description: "An advanced multi-pronged ransomware attack targeted a regional financial gateway. The threat actor, traced to the 'Neon Shadow' syndicate, deployed custom cryptographic payloads, demanding 15 BTC.",
    modusOperandi: "Spear-phishing combined with zero-day exploit in VPN gateway, followed by fast lateral encryption and local shadow copy destruction.",
    suspectId: "SUS-001",
    victimName: "Apex FinCorp India",
    latOffset: -20,
    lngOffset: -10,
    isAnomaly: true,
    anomalyReason: "Bypassed three layers of secure hardware security modules (HSM) using a cryptographically derived master key within 12 seconds."
  },
  {
    id: "INC-2026-002",
    district: "Mangaluru (Dakshina Kannada)",
    policeStation: "Bunder PS",
    category: "Narcotics",
    title: "Coastal Container Narcotics Consignment",
    dateTime: "2026-07-11T23:45:00",
    locationName: "Bunder Cargo Port, Wharf 4",
    riskScore: 85,
    status: "Investigating",
    description: "During a routine customs and intelligence audit, a concealed shipment containing 45kg of high-purity synthetic chemical precursors was seized. Shipping manifest was forged under a shell pharmaceutical company.",
    modusOperandi: "Double-walled shipping container structures with active chemical neutralizer sprays to bypass port canine units.",
    suspectId: "SUS-002",
    victimName: "State Cargo Security",
    latOffset: 30,
    lngOffset: -25,
    isAnomaly: false
  },
  {
    id: "INC-2026-003",
    district: "Kalaburagi District",
    policeStation: "Chowk PS",
    category: "Violent Crime",
    title: "Armed Factional Land Clashes",
    dateTime: "2026-07-10T14:30:00",
    locationName: "Sultanpur Suburban Border",
    riskScore: 78,
    status: "Investigating",
    description: "A violent dispute erupted between two local real-estate factions over a contested 40-acre government boundary line, resulting in firearms deployment and 4 injuries.",
    modusOperandi: "Pre-coordinated mob mobilization via localized encrypted messaging group, weapons smuggled via agricultural tractors.",
    suspectId: "SUS-003",
    victimName: "Sultanpur Village Council",
    latOffset: -15,
    lngOffset: 35,
    isAnomaly: false
  },
  {
    id: "INC-2026-004",
    district: "Bengaluru City",
    policeStation: "Indiranagar PS",
    category: "Financial Fraud",
    title: "AI-Synthesized Deepfake Impersonation Scam",
    dateTime: "2026-07-09T11:20:00",
    locationName: "Indiranagar double-road commercial zone",
    riskScore: 80,
    status: "Resolved",
    description: "A tech executive was coerced into transferring ₹75 Lakhs after receiving a realistic real-time video call generated using his company CEO's voice and face, instructing an urgent seed fund release.",
    modusOperandi: "Real-time generative video hijacking combined with target social profiling to exploit operational urgency.",
    suspectId: "SUS-001",
    victimName: "Rohan Singhania (VP, TechSoft)",
    latOffset: -10,
    lngOffset: 15,
    isAnomaly: true,
    anomalyReason: "Scam funds split into 48 micro-wallets and converted to decentralized stablecoins within 180 seconds of the transfer."
  },
  {
    id: "INC-2026-005",
    district: "Mysuru City",
    policeStation: "Devaraja PS",
    category: "Organized Theft",
    title: "Heritage Temple Artifact Extrication",
    dateTime: "2026-07-08T02:00:00",
    locationName: "Srirangapatna Outer Temple Grounds",
    riskScore: 65,
    status: "Resolved",
    description: "Three historically significant panchaloha bronze statues dating to the 16th century were systematically stolen from an outer shrine bypass tunnel. Relics recovered near district toll checkpoint.",
    modusOperandi: "Deactivation of local grid relays by cutting physical overhead wires, lockpicking ancient stone-vault pins.",
    suspectId: "SUS-004",
    victimName: "Archeological Trust",
    latOffset: 25,
    lngOffset: 20,
    isAnomaly: false
  },
  {
    id: "INC-2026-006",
    district: "Hubballi-Dharwad City",
    policeStation: "Suburban PS",
    category: "Smuggling",
    title: "Inter-State Border Timber & Rosewood Smuggling",
    dateTime: "2026-07-07T21:10:00",
    locationName: "Navanagar Highway Outpost",
    riskScore: 70,
    status: "Active",
    description: "A high-capacity logistics container truck carrying smuggled red sanders and rosewood logs worth ₹2 Crores was intercepted using fake interstate transit clearances.",
    modusOperandi: "Forging official Forest Department transit stamps and hiding the premium timber beneath layers of commercial onion sacs.",
    suspectId: "SUS-002",
    victimName: "Karnataka Forest Dept",
    latOffset: 10,
    lngOffset: -15,
    isAnomaly: false
  }
];

export const mockSuspects: SuspectProfile[] = [
  {
    id: "SUS-001",
    name: "Aditya Hegde",
    alias: "Spike / Neon",
    age: 29,
    primaryMO: "Cryptographic Intrusion & AI Deepfake Hijacking",
    riskLevel: "Critical",
    gangAssociation: "Neon Shadow Cyber Network",
    activeCasesCount: 4,
    knownContactsCount: 12,
    status: "Absconding",
    avatarColor: "#ef4444", // red
    linkedIncidentIds: ["INC-2026-001", "INC-2026-004"]
  },
  {
    id: "SUS-002",
    name: "Karan 'Manga' Shetty",
    alias: "Bunder Bhai",
    age: 41,
    primaryMO: "Coastal Drug Trafficking & Highway Logistical Contraband",
    riskLevel: "High",
    gangAssociation: "Coastal Port Cartel",
    activeCasesCount: 3,
    knownContactsCount: 18,
    status: "Under Surveillance",
    avatarColor: "#f97316", // orange
    linkedIncidentIds: ["INC-2026-002", "INC-2026-006"]
  },
  {
    id: "SUS-003",
    name: "Dharma Gouda",
    alias: "Kallu",
    age: 48,
    primaryMO: "Violent Land Grab & Real-estate Aggression",
    riskLevel: "High",
    gangAssociation: "Northern Faction Syndicate",
    activeCasesCount: 2,
    knownContactsCount: 9,
    status: "In Custody",
    avatarColor: "#eab308", // yellow
    linkedIncidentIds: ["INC-2026-003"]
  },
  {
    id: "SUS-004",
    name: "Manjunath Swamy",
    alias: "Sanna",
    age: 35,
    primaryMO: "Ancient Relic Lockpicking & Museum Logistics",
    riskLevel: "Medium",
    gangAssociation: "Deccan Artifact Smuggling Syndicate",
    activeCasesCount: 1,
    knownContactsCount: 6,
    status: "In Custody",
    avatarColor: "#3b82f6", // blue
    linkedIncidentIds: ["INC-2026-005"]
  }
];

export const initialNetworkLinks: NetworkLink[] = [
  // Aditya Hegde (SUS-001) links
  { source: "SUS-001", target: "Neon Shadow Cyber Network", type: "accomplice", strength: 5 },
  { source: "SUS-001", target: "Koramangala Tech Corridor, Sector 3", type: "location", strength: 4 },
  { source: "SUS-001", target: "Apex FinCorp India", type: "victim", strength: 4 },
  { source: "SUS-001", target: "+91-98801-02910 (Burner Phone)", type: "phone", strength: 5 },
  { source: "SUS-001", target: "Crypto Wallet '0x3aB9c...'", type: "financial", strength: 5 },
  
  // Karan Shetty (SUS-002) links
  { source: "SUS-002", target: "Coastal Port Cartel", type: "accomplice", strength: 5 },
  { source: "SUS-002", target: "Bunder Cargo Port, Wharf 4", type: "location", strength: 4 },
  { source: "SUS-002", target: "Hubballi Safehouse", type: "location", strength: 3 },
  { source: "SUS-002", target: "+91-82402-99120 (Encrypted Sat-Phone)", type: "phone", strength: 4 },

  // Cross links showing associations!
  { source: "Neon Shadow Cyber Network", target: "Coastal Port Cartel", type: "accomplice", strength: 2 }, // Hidden cartel-hacker alliance for port clearance
  { source: "SUS-001", target: "Hubballi Safehouse", type: "location", strength: 2 }, // Aditya spotted at Karan's safehouse
  
  // Dharma Gouda (SUS-003) links
  { source: "SUS-003", target: "Northern Faction Syndicate", type: "accomplice", strength: 5 },
  { source: "SUS-003", target: "Sultanpur Suburban Border", type: "location", strength: 5 },
  { source: "SUS-003", target: "Land registry forgery files", type: "accomplice", strength: 3 }
];
