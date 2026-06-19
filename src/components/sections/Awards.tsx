"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Award } from "lucide-react";
import { AWARDS } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">{title}</p>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
            <Award className="mt-0.5 h-3.5 w-3.5 flex-none text-teal" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Awards() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="awards" className="relative bg-mist py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Recognitions" title="Awards and Honors" />

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <Reveal>
            <ListBlock title="Academic awards" items={AWARDS.academic} />
          </Reveal>
          <Reveal delay={0.08}>
            <ListBlock title="Paper and poster presentations" items={AWARDS.presentations.slice(0, 4)} />
          </Reveal>
        </div>

        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-10 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
                <ListBlock
                  title="More presentations"
                  items={AWARDS.presentations.slice(4)}
                />
                <ListBlock title="Professional activities" items={AWARDS.professional} />
                <ListBlock title="Extra-curricular activities" items={AWARDS.extracurricular} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
          >
            {showAll ? "Show fewer" : "See more"}
            <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
