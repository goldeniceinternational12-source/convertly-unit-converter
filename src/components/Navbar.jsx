
import { ArrowLeftRight, Menu, Zap } from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={onMenuClick}
            className="rounded-xl border border-slate-200 p-2 text-slate-600"
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>

          <span className="text-xl font-black tracking-tight text-slate-900">
            Convertly
          </span>
        </div>

        <div className="hidden lg:block">
          <p className="text-sm font-semibold text-slate-800">
            Unit Converter
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Simple conversions, accurate results.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 sm:flex">
            <Zap size={15} />
            Instant Conversion
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <ArrowLeftRight size={19} />
          </div>
        </div>
      </div>
    </header>
  );
}
