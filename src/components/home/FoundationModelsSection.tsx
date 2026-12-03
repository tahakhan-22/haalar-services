import { CheckCircle2, XCircle } from "lucide-react";
import { INDIGENOUS_ADVANTAGES } from "@/data/siteData";

export default function FoundationModelsSection() {
  return (
    <section className="py-24 bg-transparent border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#f54545] font-mono text-xs uppercase tracking-widest font-bold">
            Indigenous Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-950 mt-3 tracking-tight">
            Why Haalar vs. <span className="text-[#f54545]">Foreign OEMs.</span>
          </h2>
          <p className="text-neutral-600 mt-4 text-base sm:text-lg">
            Engineered indigenously to eliminate foreign dependency, shorten turnaround times, and give strategic teams full lifecycle control.
          </p>
        </div>

        {/* 4 Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDIGENOUS_ADVANTAGES.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/85 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-neutral-200/80 hover-card-elevate flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#f54545]">
                    {item.tag}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/60 flex items-center gap-2 text-xs text-neutral-500">
                <XCircle className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>
                  <span className="font-semibold text-neutral-700">vs.</span> {item.versus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
