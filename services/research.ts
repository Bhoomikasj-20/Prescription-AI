import { GoogleGenAI } from "@google/genai";
import { MedicineDetails } from "@/types";

function extractJson(text: string) {
  let cleaned = text.trim();
  const match = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (match) {
    cleaned = match[1].trim();
  }
  if (cleaned.startsWith('`') && cleaned.endsWith('`')) {
      cleaned = cleaned.slice(1, -1);
  }
  return JSON.parse(cleaned);
}

export async function researchMedicine(medicineName: string): Promise<Partial<MedicineDetails>> {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `
      You are an expert medical AI. Provide detailed, factual medical information for the medicine "${medicineName}".
      
      If the medicine is not recognized or you have low confidence, set confidence to a low number and provide a verificationMessage explaining that it couldn't be verified.
      Otherwise, set confidence to a high number (e.g. 95) and provide all the requested details accurately, based on established medical knowledge. Do not hallucinate.
      
      Format the output EXACTLY as a JSON object matching this schema (do not include markdown or backticks):
      {
        "genericName": "string",
        "brandName": "string",
        "drugClass": "string",
        "primaryUses": "string",
        "diseasesTreated": "string",
        "recommendedTiming": "string",
        "foodGuidance": "string",
        "commonSideEffects": "string",
        "importantWarnings": "string",
        "purpose": "string (A simple patient-friendly explanation of what the medicine does)",
        "whyPrescribed": "string (Why a doctor typically prescribes this)",
        "source": "string (e.g., 'Verified by AI Medical Knowledge')",
        "confidence": number (0-100 indicating confidence level in these details),
        "verificationMessage": "string (Only if confidence is low)"
      }
    `;

    const payload = {
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    };

    console.log("Medicine:", medicineName);
    console.log("Request Payload:", JSON.stringify(payload, null, 2));

    const response = await ai.models.generateContent(payload);

    console.log("Gemini Raw Response:", response.text);

    const content = response.text;
    if (!content) {
      throw new Error("Failed to generate research data");
    }

    const parsedResponse = extractJson(content) as Partial<MedicineDetails>;
    console.log("Parsed Response:", JSON.stringify(parsedResponse, null, 2));

    return parsedResponse;
  } catch (error: any) {
    console.log("Error Stack:", error);
    return {
      confidence: 0,
      verificationMessage: "Medicine details are temporarily unavailable. Prescription was successfully analyzed. Please consult your doctor or pharmacist for confirmation.",
    };
  }
}
