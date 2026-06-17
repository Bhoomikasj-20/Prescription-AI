import Link from "next/link";
import { ArrowRight, UploadCloud, Activity, ShieldCheck, Languages, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-24 md:py-32 overflow-hidden bg-white dark:bg-slate-950 transition-colors">
        <div className="absolute inset-0 bg-blue-50/50 dark:bg-blue-950/20 [mask-image:linear-gradient(to_bottom,white,transparent)] dark:[mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-sm text-blue-600 dark:text-blue-400 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 mr-2 animate-pulse"></span>
            AI-Powered Medical Assistant
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Understand Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">Medical Prescriptions</span> Instantly
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Upload any handwritten or printed prescription. Our advanced AI will extract the medicines, explain their purpose, and provide verified medical guidance in your preferred language.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/upload" className="inline-flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-14 text-lg w-full sm:w-auto shadow-lg shadow-blue-200 dark:shadow-none font-medium transition-colors">
              Analyze Prescription <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="#how-it-works" className="inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-900 dark:text-white px-8 h-14 text-lg w-full sm:w-auto font-medium transition-colors">
              How it works
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">How It Works</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">Three simple steps to understand your medication better.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
              <UploadCloud className="w-10 h-10 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 dark:text-white">Upload Prescription</h3>
              <p className="text-slate-600 dark:text-slate-400">Take a photo or upload a PDF of your doctor&apos;s handwritten or printed prescription.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
              <Activity className="w-10 h-10 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 dark:text-white">AI Extraction</h3>
              <p className="text-slate-600 dark:text-slate-400">Our medical OCR AI reads even the messiest handwriting to extract the exact medicines prescribed.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
              <ShieldCheck className="w-10 h-10 text-blue-500 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 dark:text-white">Get Explanations</h3>
              <p className="text-slate-600 dark:text-slate-400">Receive detailed, verified explanations for each medicine, including usage, timing, and side effects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Languages */}
      <section className="py-20 bg-white dark:bg-slate-950 transition-colors">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Multi-Language Support</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed text-lg">
                Healthcare information should be accessible to everyone in the language they understand best. Prescription AI provides full translation of complex medical terms into simple regional languages.
              </p>
              <ul className="space-y-4">
                {['English', 'Kannada (ಕನ್ನಡ)', 'Hindi (हिंदी)', 'Tamil (தமிழ்)', 'Telugu (తెలుగు)', 'Malayalam (മലയാളം)'].map((lang, i) => (
                  <li key={i} className="flex items-center text-slate-700 dark:text-slate-300 font-medium text-lg">
                    <Languages className="w-6 h-6 text-blue-500 mr-3" />
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 text-blue-600 dark:text-blue-400">
                <FileText className="w-32 h-32" />
              </div>
              <h3 className="text-xl font-bold mb-4 relative z-10 dark:text-white">Export to PDF or TXT</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 relative z-10 text-lg">
                Generate professional PDF reports or clean TXT files of your analyzed prescriptions to keep for your records or share with family members.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="py-12 bg-red-50 dark:bg-red-950/20 border-y border-red-100 dark:border-red-900/30 transition-colors">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ShieldCheck className="w-12 h-12 text-red-500 dark:text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-red-900 dark:text-red-300 mb-2">Medical Disclaimer</h2>
          <p className="text-red-700 dark:text-red-400/80 text-lg">
            This application provides educational information only and is <strong>NOT a substitute for professional medical advice</strong>. 
            Never change your dosage, stop taking medicines, or start new ones based on this tool. Always consult your doctor for final diagnosis and treatment guidance.
          </p>
        </div>
      </section>
    </div>
  );
}
