import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { CASE_STUDIES } from "@/data/siteData";
import { PRODUCT_CARD_BACKGROUNDS } from "@/data/productsData";

export default function CaseStudiesSection() {
  return (
    <section id="portfolio" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#f54545] font-mono text-xs uppercase tracking-widest font-bold">
              Haalar Products
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-950 mt-3 tracking-tight">
              Field-Tested Defense & RF Systems in <br />
              <span className="text-[#f54545]">Operational Deployment.</span>
            </h2>
            <p className="text-neutral-600 mt-3 text-base max-w-xl">
              Explore DDS &amp; SDR jammers, counter-UAS detectors &amp; anti-drone hardware, SDR direction finders, jammer testing devices, decoy systems, and tactical avionics engineered by Haalar Services.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold text-sm hover:bg-neutral-800 transition-colors self-start md:self-auto"
          >
            <span>Browse Complete Product Lineup</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((study) => {
            const bgImage = PRODUCT_CARD_BACKGROUNDS[study.slug];
            return (
              <div
                key={study.slug}
                className={`relative overflow-hidden rounded-3xl p-8 border border-neutral-200/80 bg-gradient-to-br ${study.bgClass} hover-card-elevate flex flex-col justify-between`}
              >
                {bgImage && (
                  <>
                    <Image
                      src={bgImage}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-right pointer-events-none z-0 opacity-95"
                      aria-hidden="true"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#faf6f0]/95 via-[#faf6f0]/80 to-[#faf6f0]/25 pointer-events-none z-0"
                    />
                  </>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs uppercase font-mono tracking-wider font-bold text-neutral-500">
                      {study.category}
                    </span>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white shadow-xs border border-neutral-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-xs font-bold text-neutral-900">
                        Field Verified
                      </span>
                    </div>
                  </div>

                  {/* Big Metric Display */}
                  <div className="my-4">
                    <div className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
                      {study.metric}
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#f54545] uppercase tracking-wide">
                      {study.metricLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mt-4">
                    {study.title}
                  </h3>

                  <p className="text-neutral-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {study.summary}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-6">
                    {study.tags.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 text-neutral-700 border border-neutral-200/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-neutral-200/60">
                  <Link
                    href={`/portfolio/${study.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 hover:text-[#f54545] transition-colors"
                  >
                    <span>View Technical Specifications</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
