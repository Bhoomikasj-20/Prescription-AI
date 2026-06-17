export interface MedicineDetails {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  timing?: string;
  doctorInstructions?: string;
  
  // Research facts
  genericName?: string;
  brandName?: string;
  drugClass?: string;
  primaryUses?: string;
  diseasesTreated?: string;
  recommendedTiming?: string;
  foodGuidance?: string;
  commonSideEffects?: string;
  importantWarnings?: string;
  
  // Patient-friendly explanation
  purpose?: string;
  whyPrescribed?: string;
  source?: string;
  
  // Validation status
  confidence?: number;
  verificationMessage?: string;
}

export interface PrescriptionAnalysisResult {
  medicines: MedicineDetails[];
  overallSummary: {
    possibleCondition: string;
    confidence: number;
    importantNote: string;
  };
}
