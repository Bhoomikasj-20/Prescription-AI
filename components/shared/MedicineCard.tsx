import { MedicineDetails } from "@/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Clock, Utensils, AlertTriangle, Pill, Info, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface MedicineCardProps {
  medicine: MedicineDetails;
}

export default function MedicineCard({ medicine }: MedicineCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    let textToCopy = `${medicine.name}\n`;
    if (medicine.dosage) textToCopy += `Dosage: ${medicine.dosage}\n`;
    if (medicine.frequency) textToCopy += `Frequency: ${medicine.frequency}\n`;
    if (medicine.timing) textToCopy += `Timing: ${medicine.timing}\n`;
    if (medicine.duration) textToCopy += `Duration: ${medicine.duration}\n`;
    if (medicine.purpose) textToCopy += `Purpose: ${medicine.purpose}\n`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast.success("Medicine details copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="w-full shadow-sm hover:shadow-md transition-shadow dark:bg-slate-900">
      <CardHeader className="bg-slate-50/50 dark:bg-slate-800/50 border-b">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-2xl text-blue-900 dark:text-blue-400 flex items-center gap-2">
              <Pill className="w-5 h-5 text-blue-600" />
              {medicine.name}
              {medicine.dosage && (
                <Badge variant="secondary" className="ml-2 font-normal">
                  {medicine.dosage}
                </Badge>
              )}
            </CardTitle>
            <CardDescription className="mt-1">
              {medicine.genericName && `Generic: ${medicine.genericName}`}
              {medicine.drugClass && ` • Class: ${medicine.drugClass}`}
            </CardDescription>
          </div>
          {medicine.confidence !== undefined && medicine.confidence > 90 && (
            <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200 shrink-0 ml-4 whitespace-nowrap text-sm px-3 py-1">
              <Check className="w-4 h-4 mr-1" /> High Confidence
            </Badge>
          )}
          {medicine.confidence !== undefined && medicine.confidence >= 70 && medicine.confidence <= 90 && (
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200 shrink-0 ml-4 whitespace-nowrap text-sm px-3 py-1">
              <Check className="w-4 h-4 mr-1" /> Verified
            </Badge>
          )}
          {(medicine.confidence === undefined || medicine.confidence < 70) && (
            <Badge variant="destructive" className="shrink-0 ml-4 whitespace-nowrap text-sm px-3 py-1">
              <AlertTriangle className="w-4 h-4 mr-1" /> Needs Review
            </Badge>
          )}
          <button 
            onClick={handleCopy} 
            className="ml-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
            title="Copy medicine details"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        
        {(medicine.confidence === undefined || medicine.confidence < 70) && medicine.verificationMessage && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            <p className="text-sm font-medium leading-relaxed">{medicine.verificationMessage}</p>
          </div>
        )}

        {(medicine.purpose || medicine.primaryUses) && (
          <>
            {/* Purpose & Why Prescribed */}
            <div className="space-y-2 bg-blue-50/50 dark:bg-blue-900/10 p-5 rounded-xl border border-blue-100 dark:border-blue-900/30">
          <div className="flex gap-3">
            <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Purpose</h4>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mt-1">{medicine.purpose || medicine.primaryUses}</p>
            </div>
          </div>
          {medicine.whyPrescribed && (
            <div className="flex gap-2 mt-3 pt-3 border-t border-blue-100">
              <div className="w-6 shrink-0" /> {/* Spacer */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Why Doctor Prescribed It</h4>
                <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mt-1">{medicine.whyPrescribed}</p>
              </div>
            </div>
          )}
        </div>

        {/* Timing and Food */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-xl h-fit text-orange-600 dark:text-orange-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Dosage & Timing</h4>
              <p className="text-base text-slate-700 dark:text-slate-300 font-medium mt-1">
                {medicine.frequency} {medicine.duration ? `for ${medicine.duration}` : ''}
              </p>
              {medicine.recommendedTiming && (
                <p className="text-base text-slate-600 dark:text-slate-400 mt-1">{medicine.recommendedTiming}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl h-fit text-emerald-600 dark:text-emerald-400">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Food Guidance</h4>
              <p className="text-base text-slate-700 dark:text-slate-300 mt-1">
                {medicine.foodGuidance || medicine.doctorInstructions || "Consult doctor for food guidance"}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Side Effects & Warnings */}
        {(medicine.commonSideEffects || medicine.importantWarnings) && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Safety Information
            </h4>
            <div className="text-base text-slate-600 dark:text-slate-400 space-y-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
              {medicine.commonSideEffects && (
                <p><strong className="text-slate-700 dark:text-slate-300">Side Effects:</strong> {medicine.commonSideEffects}</p>
              )}
              {medicine.importantWarnings && (
                <p><strong className="text-slate-700 dark:text-slate-300">Warnings:</strong> {medicine.importantWarnings}</p>
              )}
            </div>
          </div>
        )}

        {/* Source */}
        {medicine.source && (
          <div className="text-xs text-slate-400 text-right">
            Source: {medicine.source}
          </div>
        )}
        </>
        )}

      </CardContent>
    </Card>
  );
}
