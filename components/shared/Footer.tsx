import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t py-8 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Prescription AI. All rights reserved.
        </p>
        <p className="text-sm text-slate-500 flex items-center gap-1">
          Built with <Heart className="h-4 w-4 text-red-500 fill-current" /> for better healthcare
        </p>
      </div>
    </footer>
  );
}
