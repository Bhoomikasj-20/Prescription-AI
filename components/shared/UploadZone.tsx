"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import { UploadCloud, File, X, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";
import { toast } from "sonner";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function UploadZone() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    const selectedFile = acceptedFiles[0];
    
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_SIZE) {
        setError("File size exceeds the 10MB limit. Please upload a smaller file.");
        return;
      }
      
      setFile(selectedFile);
      
      // Create preview for images
      if (selectedFile.type.startsWith("image/")) {
        const objectUrl = URL.createObjectURL(selectedFile);
        setPreviewUrl(objectUrl);
      } else if (selectedFile.type === "application/pdf") {
        setPreviewUrl("pdf");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      "application/pdf": [".pdf"]
    },
    maxFiles: 1,
    multiple: false
  });

  const removeFile = () => {
    setFile(null);
    setPreviewUrl(null);
    setError(null);
  };

  const preprocessImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type === "application/pdf") {
        // Skip preprocessing for PDFs
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
        return;
      }

      const img = new window.Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve("");

        // Auto-crop (simplified: we just ensure max dimensions for Gemini to avoid huge payloads)
        const MAX_DIM = 2000;
        let width = img.width;
        let height = img.height;
        if (width > MAX_DIM || height > MAX_DIM) {
          const ratio = Math.min(MAX_DIM / width, MAX_DIM / height);
          width *= ratio;
          height *= ratio;
        }

        canvas.width = width;
        canvas.height = height;

        // Apply contrast and grayscale to drastically improve OCR of handwriting
        ctx.filter = 'grayscale(100%) contrast(150%) brightness(110%)';
        ctx.drawImage(img, 0, 0, width, height);

        // We can't do complex sharpening natively in canvas easily without pixel manipulation,
        // but high contrast + grayscale + slight brightness handles 90% of the noise.
        
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = reject;
      img.src = objectUrl;
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;

    try {
      setIsAnalyzing(true);
      setError(null);
      setProgress(10); // Start progress

      // Preprocess image for better OCR
      const base64Data = await preprocessImage(file);
      setProgress(30);

      // Call the API endpoint
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileData: base64Data,
          fileType: file.type === "application/pdf" ? file.type : "image/jpeg",
        }),
      });

      setProgress(80);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze prescription");
      }

      if (data.confidence < 70) {
        toast?.error("Prescription unclear. The handwriting was very difficult to read.", { duration: 5000 });
      }

      setProgress(100);

      // Store results in sessionStorage and navigate
      sessionStorage.setItem("prescriptionResults", JSON.stringify(data.results));
      sessionStorage.setItem("prescriptionConfidence", data.confidence.toString());
      if (previewUrl && previewUrl !== "pdf") {
        sessionStorage.setItem("prescriptionImage", previewUrl);
      }
      
      router.push("/results");

    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "An unexpected error occurred";
      setError(message);
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!file ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200 ease-in-out
            ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}
          `}
        >
          <input {...getInputProps()} />
          <UploadCloud className={`w-16 h-16 mx-auto mb-4 ${isDragActive ? 'text-blue-500' : 'text-slate-400'}`} />
          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            {isDragActive ? "Drop your file here" : "Drag & drop your prescription"}
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Supported formats: JPG, PNG, WEBP, PDF (Max 10MB)
          </p>
          <Button type="button" variant="secondary" className="rounded-full pointer-events-none">
            Browse Files
          </Button>
        </div>
      ) : (
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 overflow-hidden relative">
                {previewUrl === "pdf" ? (
                  <File className="w-8 h-8 text-blue-500" />
                ) : previewUrl ? (
                  <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                ) : null}
              </div>
              <div className="overflow-hidden">
                <p className="font-medium text-slate-900 truncate" title={file.name}>
                  {file.name}
                </p>
                <p className="text-sm text-slate-500">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            
            {!isAnalyzing && (
              <button
                onClick={removeFile}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {isAnalyzing ? (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" />
                    Analyzing with AI...
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                  Reading handwriting, identifying medicines, and fetching verified medical facts...
                </p>
              </div>
              
              {/* Loading Skeleton */}
              <div className="mt-8 space-y-4 animate-pulse">
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
                <div className="space-y-3">
                  <div className="h-24 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 w-full"></div>
                  <div className="h-24 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 w-full"></div>
                </div>
              </div>
            </div>
          ) : (
            <Button
              onClick={handleAnalyze}
              className="w-full h-12 text-lg rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
            >
              Analyze Prescription
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
