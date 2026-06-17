import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { extractPrescriptionData } from "@/services/ocr";
import { researchMedicine } from "@/services/research";

export const maxDuration = 60; // Set maximum execution time for Vercel

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fileData, fileType } = body;

    if (!fileData) {
      return NextResponse.json({ error: "No file data provided" }, { status: 400 });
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

    // 1. Extract raw medicines from image using Gemini Vision
    console.log("Extracting prescription data...");
    const extractionResult = await extractPrescriptionData(fileData, fileType);
    
    const confidenceScore = extractionResult.overallSummary?.confidence || 0;
    
    if (confidenceScore < 70) {
      return NextResponse.json({ 
        error: "Prescription unclear. Please upload a better image.",
        confidence: confidenceScore 
      }, { status: 400 });
    }

    // 2. Perform research for each medicine
    console.log("Researching medicines...");
    const researchedMedicines = [];
    
    for (let i = 0; i < extractionResult.medicines.length; i++) {
      const med = extractionResult.medicines[i];
      try {
        const researchData = await researchMedicine(med.name);
        researchedMedicines.push({ ...med, ...researchData });
      } catch (error: any) {
        console.error(`Failed to research medicine ${med.name}:`, error);
        researchedMedicines.push({
          ...med,
          confidence: 0,
          verificationMessage: "Medicine details are temporarily unavailable. Prescription was successfully analyzed. Please consult your doctor or pharmacist for confirmation."
        });
      }
      
      // Delay to avoid free tier rate limits (15 RPM / 2 concurrent)
      if (i < extractionResult.medicines.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    return NextResponse.json({
      results: {
        medicines: researchedMedicines,
        overallSummary: extractionResult.overallSummary,
      },
      confidence: confidenceScore
    });

  } catch (error: unknown) {
    console.error("Analysis API Error:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;
    return NextResponse.json(
      { error: "Failed to analyze prescription", details: errorMessage, stack: errorStack },
      { status: 500 }
    );
  }
}
