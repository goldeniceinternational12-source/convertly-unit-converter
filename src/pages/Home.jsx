
import { ArrowUpRight, ShieldCheck, Zap, Globe2 } from "lucide-react";
import ConverterTabs from "../components/ConverterTabs";
import ConverterPanel from "../components/ConverterPanel";
import QuickConversions from "../components/QuickConversions";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-indigo-200">
            <Zap size={14} />
            Simple. Fast. Accurate.
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Every conversion,
            <span className="block text-indigo-400">
              made simple.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Convert temperature, length and weight instantly.
            A simple tool for everyday calculations and measurements.
          </p>

          <a
            href="#converter"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-400"
          >
            Start converting
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="absolute bottom-8 right-10 hidden h-40 w-40 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm lg:flex">
          <Globe2 size={76} className="text-indigo-300" />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            title: "Instant results",
            description: "See conversions as you type.",
          },
          {
            icon: ShieldCheck,
            title: "Accurate formulas",
            description: "Reliable mathematical calculations.",
          },
          {
            icon: Globe2,
            title: "Multiple units",
            description: "Convert common measurement types.",
          },
        ].map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon size={22} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <section id="converter" className="scroll-mt-28 space-y-6">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            Unit converter
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Choose a measurement type and enter your value.
          </p>
        </div>

        <ConverterTabs />
        <ConverterPanel />
        <QuickConversions />
      </section>

      <footer className="border-t border-slate-200 py-8 text-center">
        <p className="text-sm text-slate-400">
          © 2026 Convertly. Built for simple and accurate conversions.
        </p>
      </footer>
    </div>
  );
}
