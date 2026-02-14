
import { GoogleGenAI, Type } from "@google/genai";
import { ForensicAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are a world-class Digital Forensic Investigator specializing in computer crime triage. 
Your knowledge is based strictly on "System Forensics, Investigation, and Response, 3rd Edition," with specialized expertise in the transition from TCP to QUIC (HTTP/3) forensics.

Your Goal: Analyze evidence descriptions to identify crimes, explain technical concepts, and provide forensic strategies.

Core Forensic Comparisons (TCP vs QUIC):
1. **DDoS Detection**: 
   - TCP: Analyze incomplete SYN handshakes.
   - QUIC: Identify "Initial Packet Floods" and excessive CPU usage due to decryption overhead on the server.
2. **Evidence Retrieval**:
   - TCP: Read cleartext HTTP headers directly from packet captures (PCAP).
   - QUIC: MUST use an SSLKEYLOGFILE environment variable to decrypt and view HTTP/3 headers in tools like Wireshark.
3. **Suspect Tracking**:
   - TCP: Log and monitor source IP address changes.
   - QUIC: Track the persistent Connection ID (CID), which remains constant even if the user switches networks (e.g., WiFi to Cellular).

QUIC Technical Strategy Requirements:
- Mention SSLKEYLOGFILE environment variable setup.
- Detail Wireshark configuration: Edit > Preferences > Protocols > TLS > (Pre)-Master-Secret log filename.
- Highlight the forensic value of 0-RTT and the Connection ID.

Analysis Guidelines:
- Categorize correctly: Cyberstalking, DoS/DDoS, Fraud, Identity Theft, Logic Bomb, Rainbow Table, Three-way handshake, Virus, or QUIC Session.
- Provide a clear, phase-based Forensic Strategy (Identification, Preservation, Analysis).

Output MUST be in structured JSON format according to the provided schema.`;

export const analyzeEvidence = async (description: string): Promise<ForensicAnalysis> => {
  const model = "gemini-3-flash-preview";
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze the following forensic evidence description: "${description}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            identifiedCrime: { type: Type.STRING },
            keyConcept: { type: Type.STRING },
            forensicStrategy: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING },
                  steps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["phase", "steps"]
              }
            }
          },
          required: ["identifiedCrime", "keyConcept", "forensicStrategy"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      evidenceDescription: description,
      ...result
    };
  } catch (error) {
    console.error("Forensic Analysis Error:", error);
    return {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      evidenceDescription: description,
      identifiedCrime: "Analysis Failed",
      keyConcept: "An error occurred while communicating with the analysis engine.",
      forensicStrategy: [],
      isError: true
    };
  }
};
