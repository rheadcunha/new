"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink, Quote } from "lucide-react";
import { RECOMMENDATIONS } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const INITIAL_COUNT = 2;

export function Recommendations() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? RECOMMENDATIONS : RECOMMENDATIONS.slice(0, INITIAL_COUNT);

  return (
    <section id="recommendations" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Professional endorsements" title="Recommendations" />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {visible.map((rec, index) => (
            <Reveal key={rec.url} delay={Math.min((index % INITIAL_COUNT) * 0.08, 0.24)}>
              <a
                href={rec.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift sm:p-8"
              >
                <Quote className="h-6 w-6 text-teal/50" />
                <p className="balance mt-4 flex-1 font-display text-lg font-medium italic leading-snug text-ink">
                  &ldquo;{rec.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">{rec.name}</p>
                    <p className="text-xs leading-relaxed text-ink-soft">{rec.title}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">{rec.org}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 flex-none text-ink-faint transition-colors duration-300 group-hover:text-teal" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {RECOMMENDATIONS.length > INITIAL_COUNT && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
            >
              {showAll ? "Show fewer" : `See ${RECOMMENDATIONS.length - INITIAL_COUNT} more`}
              <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
