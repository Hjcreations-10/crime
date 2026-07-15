import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client helper to prevent startup crashes if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// AI Report Generator Endpoint using Gemini 3.5 Flash
app.post("/api/gemini/generate-report", async (req, res) => {
  const { category, district, suspect, details } = req.body;

  try {
    const ai = getAiClient();

    const systemInstruction = `You are a Senior Crime Intelligence Analyst and Legal Expert for the Karnataka State Police (KSP) State Crime Records Bureau (SCRB).
Your job is to analyze raw incident inputs and generate an official, highly detailed, and structured "KSP Criminological Intelligence & Case Analysis Report".
Adopt an objective, professional, and formal police intelligence tone. Never use flowery, non-standard, or conversational introductory text. Output the report immediately.`;

    const userPrompt = `Generate a comprehensive case report based on the following raw log entries:
- Crime Classification: ${category || "General Threat"}
- Incident Location / District: ${district || "State Jurisdiction"}
- Suspect Profile (Name/Alias/Gang): ${suspect || "Unknown / Under investigation"}
- Raw Operational Log Details: ${details || "No details provided."}

The intelligence report must be divided into these exact styled sections:

# KSP STATE CRIME RECORDS BUREAU (SCRB) - INTELLIGENCE BRIEF
**OFFICIAL CLASSIFICATION: LAW ENFORCEMENT INTERNAL USE ONLY**
**GENERATION DATE: 2026-07-13**

---

## 1. CASE DISPATCH SUMMARY & HEADER
[Provide a formalized case description with designated reference IDs, dates, local police dispatch summaries, and regional HQ coordinates.]

## 2. DETAILED MODUS OPERANDI (MO) ANALYSIS
[Analyze the offender's specific techniques, tools used, operational sequence, and vulnerability points exploited. Detail how this MO links to known syndicate tactics.]

## 3. STATUTORY CHARGE RECOMMENDATIONS (BNS & IT ACT)
[Specify recommended criminal charges under the modern "Bharatiya Nyaya Sanhita" (BNS) (e.g. Section 318 for cheating, Section 111 for organized crime, Section 303 for theft) and relevant sections of the "Information Technology Act" (IT Act) (e.g. 66C/66D) where applicable. Explain the statutory logic briefly.]

## 4. TACTICAL ACTION PLAN & INVESTIGATIVE LEADS
[Outline a step-by-step intelligence action plan. Provide concrete directions on suspect surveillance, financial audits/cyber wallets to freeze, coordinate agencies to alert (e.g. CBI, IB, NCRB), and potential safehouses to raid.]

---
**REPORT SEALED BY: KSP SCRB COGNITIVE CO-PILOT**`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.2, // low temperature for highly analytical/legal precision
      },
    });

    const reportText = response.text || "No intelligence report generated.";
    res.json({ success: true, report: reportText });
  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message || "An unexpected error occurred during report generation." 
    });
  }
});

// AI Forensics Evidence Sketcher Endpoint using gemini-3-pro-image-preview
app.post("/api/gemini/generate-image", async (req, res) => {
  const { prompt, size, aspectRatio } = req.body;

  if (!prompt || !prompt.trim()) {
    res.status(400).json({ success: false, error: "Prompt is required." });
    return;
  }

  // Set the default model as requested: gemini-3-pro-image-preview
  const modelName = "gemini-3-pro-image-preview";

  try {
    const ai = getAiClient();
    console.log(`Generating evidence visual via model: ${modelName}, size: ${size || "1K"}, aspect ratio: ${aspectRatio || "1:1"}`);

    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio || "1:1",
          imageSize: size || "1K",
        },
      },
    });

    let base64Data: string | null = null;

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Data = part.inlineData.data;
        }
      }
    }

    if (!base64Data) {
      // If we got an empty response or different structure, check fallback
      console.log("No inlineData in primary model, trying fallback model gemini-3-pro-image...");
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-3-pro-image",
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio || "1:1",
            imageSize: size || "1K",
          },
        },
      });

      if (fallbackResponse.candidates?.[0]?.content?.parts) {
        for (const part of fallbackResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Data = part.inlineData.data;
          }
        }
      }
    }

    if (base64Data) {
      res.json({
        success: true,
        image: `data:image/png;base64,${base64Data}`,
        modelUsed: modelName
      });
    } else {
      res.status(400).json({
        success: false,
        error: "The generative model was unable to produce an image payload. Please refine your forensic descriptions."
      });
    }
  } catch (error: any) {
    console.error("Gemini Image API Error in server.ts:", error.message);
    
    // Attempt fallback in main error block too, just in case
    try {
      console.log("Error caught in main block, running desperate fallback with gemini-3-pro-image...");
      const ai = getAiClient();
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-3-pro-image",
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio || "1:1",
            imageSize: size || "1K",
          },
        },
      });

      let base64Data: string | null = null;
      if (fallbackResponse.candidates?.[0]?.content?.parts) {
        for (const part of fallbackResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Data = part.inlineData.data;
          }
        }
      }

      if (base64Data) {
        res.json({
          success: true,
          image: `data:image/png;base64,${base64Data}`,
          modelUsed: "gemini-3-pro-image"
        });
        return;
      }
    } catch (innerErr: any) {
      console.error("Fallback image model also failed:", innerErr.message);
    }

    res.status(500).json({
      success: false,
      error: error.message || "An unexpected error occurred during image generation."
    });
  }
});

// Vite middleware integration for asset serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with compiled assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Karnataka State Police Analytics server listening at http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
