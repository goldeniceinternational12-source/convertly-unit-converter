
import { Copy, Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import useConverter from "../hooks/useConverter";

export default function ConversionResult() {
  const { result, formattedResult, fromUnit, toUnit, currentCategory } =
    useConverter();

  const [copied, setCopied] = useState(false);

  const sourceUnit = currentCategory.units.find(
    (unit) => unit.id === fromUnit
  );

  const destinationUnit = currentCategory.units.find(
    (unit) => unit.id === toUnit
  );

  const copyResult = async () => {
    if (result === null) return;

    try {
      await navigator.clipboard.writeText(formattedResult);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-200 sm:p-8">
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 right-20 h-40 w-40 rounded-full bg-white/5" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-100">
            Converted result
          </p>

          <button
            onClick={copyResult}
            disabled={result === null}
            className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold transition hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="my-7">
          {result === null ? (
            <p className="text-2xl font-bold text-white/70">
              Enter a valid value
            </p>
          ) : (
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="break-all text-4xl font-black tracking-tight sm:text-6xl">
                {formattedResult}
              </span>

              <span className="text-xl font-semibold text-indigo-100">
                {destinationUnit.symbol}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-indigo-100">
          <span className="rounded-lg bg-white/15 px-3 py-2">
            {sourceUnit.symbol}
          </span>

          <ArrowRight size={16} />

          <span className="rounded-lg bg-white/15 px-3 py-2">
            {destinationUnit.symbol}
          </span>
        </div>

        <p className="mt-5 text-xs text-indigo-100">
          Results are calculated instantly as you type.
        </p>
      </div>
    </div>
  );
}
