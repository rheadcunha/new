"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative bg-mist py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Where I've worked"
          title="Research & Clinical Experience"
          description="Five roles spanning epidemiology, clinical research, teaching, and patient-facing care."
        />

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line sm:left-[9px]" aria-hidden />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-teal sm:left-[9px]"
            aria-hidden
          />

          <ol className="space-y-12">
            {EXPERIENCE.map((item, index) => (
              <li key={`${item.org}-${item.role}`} className="relative pl-8 sm:pl-10">
                <Reveal delay={Math.min(index * 0.06, 0.3)}>
                  <span
                    className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-teal bg-paper sm:left-0.5"
                    aria-hidden
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">
                      {item.dateRange}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-teal">{item.org}</p>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex gap-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]"
                      >
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-ink-faint" aria-hidden />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
