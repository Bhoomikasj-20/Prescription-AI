import Link from "next/link";
import { Pill } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Pill className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
            Prescription AI
          </span>
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link href="/upload" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Analyze
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/upload" className="inline-flex h-9 items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 text-sm font-medium transition-colors">
            Try Now
          </Link>
        </div>
      </div>
    </header>
  );
}
