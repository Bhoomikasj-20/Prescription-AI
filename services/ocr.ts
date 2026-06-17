import { GoogleGenAI } from "@google/genai";
import { PrescriptionAnalysisResult } from "@/types";

export async function extractPrescriptionData(fileData: string, fileType: string): Promise<PrescriptionAnalysisResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const base64Data = fileData.split(',')[1] || fileData;

  const prompt = `
    You are an expert Medical OCR AI and senior pharmacist. Extract the exact medicines prescribed in this image/document.
    
    CRITICAL INSTRUCTIONS FOR HANDWRITING:
    - Many prescriptions have terrible handwriting. Look at the general shape of the word, the first and last letters, and the context of the other medicines to deduce the correct drug name.
    - If a letter is ambiguous, cross-reference with known pharmacopeia names.
    - Extract the dosage (e.g., 500mg, 10ml), the frequency (e.g., 1-0-1, twice a day, BD, TDS), and the duration (e.g., 5 days, 1 month).
    - Look for any overall diagnosis, condition, or important doctor's notes (e.g., "Take after food", "Avoid alcohol").
    
    If you cannot read the medicine name with high confidence despite your best effort, skip it or note low confidence.
    
    Format the output EXACTLY as a JSON object matching this TypeScript interface (do not include markdown or backticks):
    {
      "medicines": [
        {
          "name": "string (The extracted medicine brand or generic name)",
          "dosage": "string",
          "timing": "string",
          "frequency": "string",
          "duration": "string"
        }
      ],
      "overallSummary": {
        "possibleCondition": "string (Deduce the condition based on the medicines if not explicitly stated)",
        "confidence": number (0-100, representing your confidence in reading the handwriting),
        "importantNote": "string (Any extra notes written by the doctor)"
      }
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Data,
                mimeType: fileType,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    const content = response.text;
    if (!content) {
      throw new Error("Failed to extract data from image");
    }

    const parsed = JSON.parse(content) as PrescriptionAnalysisResult;
    return parsed;
  } catch (error) {
    console.error("OCR API Error:", error);
    throw new Error("Failed to process prescription image");
  }
}
