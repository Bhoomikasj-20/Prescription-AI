import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

export const maxDuration = 60; // Set maximum execution time for Vercel

export async function POST(req: Request) {
  try {
    const { data, targetLanguage } = await req.json();

    if (!data || !targetLanguage) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Dynamically load .env.local if undefined
    if (!process.env.GEMINI_API_KEY) {
      try {
        const envPath = path.join(process.cwd(), '.env.local');
        if (fs.existsSync(envPath)) {
          const envContent = fs.readFileSync(envPath, 'utf8');
          const geminiMatch = envContent.match(/^GEMINI_API_KEY=(.*)$/m);
          if (geminiMatch) process.env.GEMINI_API_KEY = geminiMatch[1].trim();
        }
      } catch {
        // Ignore error
      }
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    const prompt = `
      You are an expert medical translator. Translate the following JSON data into ${targetLanguage}.
      
      Requirements:
      1. ONLY translate the instructional fields (purpose, whyPrescribed, primaryUses, diseasesTreated, recommendedTiming, foodGuidance, commonSideEffects, importantWarnings, confidenceWarning, overallSummary.possibleCondition, overallSummary.importantNote, and the dosage/timing/frequency/duration fields).
      2. DO NOT translate the genericName or brandName. Keep them in English.
      3. Maintain the EXACT SAME JSON structure as the input. Do not add any new root keys.
      4. Ensure medical terms are accurately translated into patient-friendly language.
      
      Input JSON:
      ${JSON.stringify(data)}
    `;

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const content = response.text;
    if (!content) throw new Error("Failed to generate translation");

    const parsed = JSON.parse(content);
    return NextResponse.json(parsed);

  } catch (error: unknown) {
    console.error("Translation API Error:", error);
    return NextResponse.json(
      { error: "Failed to translate text" },
      { status: 500 }
    );
  }
}
