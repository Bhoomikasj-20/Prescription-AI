import UploadZone from "@/components/shared/UploadZone";

export default function UploadPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Analyze Your Prescription</h1>
        <p className="text-slate-600">
          Upload a clear photo or PDF of your medical prescription. Our AI will extract the details and explain them in simple terms.
        </p>
      </div>
      
      <UploadZone />
    </div>
  );
}
