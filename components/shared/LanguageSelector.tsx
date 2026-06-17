"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Languages, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PrescriptionAnalysisResult } from "@/types";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "kn", name: "Kannada (ಕನ್ನಡ)" },
  { code: "hi", name: "Hindi (हिंदी)" },
  { code: "ta", name: "Tamil (தமிழ்)" },
  { code: "te", name: "Telugu (తెలుగు)" },
  { code: "ml", name: "Malayalam (മലയാളം)" },
];

interface LanguageSelectorProps {
  currentData: PrescriptionAnalysisResult;
  onTranslated: (newData: PrescriptionAnalysisResult) => void;
}

export default function LanguageSelector({ currentData, onTranslated }: LanguageSelectorProps) {
  const [isTranslating, setIsTranslating] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");

  const handleTranslate = async (targetLang: string) => {
    if (targetLang === currentLang) return;
    
    // We only perform server translation if it's not English
    // In a real app, you might want to cache translations in sessionStorage
    
    try {
      setIsTranslating(true);
      toast.info(`Translating to ${LANGUAGES.find(l => l.code === targetLang)?.name}...`);
      
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: currentData,
          targetLanguage: targetLang
        }),
      });

      if (!response.ok) throw new Error("Translation failed");

      const translatedData = await response.json();
      onTranslated(translatedData);
      setCurrentLang(targetLang);
      toast.success("Translation complete!");
      
    } catch (error) {
      console.error(error);
      toast.error("Failed to translate. Please try again.");
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center text-sm font-medium text-slate-500 mr-2">
        <Languages className="w-4 h-4 mr-2" />
        Translate:
      </div>
      {LANGUAGES.map((lang) => (
        <Button
          key={lang.code}
          variant={currentLang === lang.code ? "default" : "outline"}
          size="sm"
          className={currentLang === lang.code ? "bg-blue-600 text-white" : "text-slate-600"}
          onClick={() => handleTranslate(lang.code)}
          disabled={isTranslating}
        >
          {isTranslating && currentLang !== lang.code ? (
            <Loader2 className="w-3 h-3 mr-1 animate-spin" />
          ) : null}
          {lang.name.split(' ')[0]} {/* Show only English part for compactness on mobile */}
        </Button>
      ))}
    </div>
  );
}
