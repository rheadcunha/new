"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PROJECTS } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

const INITIAL_COUNT = 6;

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? PROJECTS : PROJECTS.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected projects"
          title="Research & Data Analysis"
          description="Twelve studies across epidemiology, biostatistics, GIS, and health finance — each card surfaces the headline result."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={Math.min((index % INITIAL_COUNT) * 0.06, 0.3)}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-lift">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                    {project.category}
                  </span>
                  {project.highlight && (
                    <span className="figure rounded-lg bg-coral-soft px-2.5 py-1 text-sm font-semibold text-coral">
                      {project.highlight}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-semibold leading-snug text-ink">
                  {project.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {PROJECTS.length > INITIAL_COUNT && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
            >
              {showAll ? "Show fewer projects" : `See ${PROJECTS.length - INITIAL_COUNT} more projects`}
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
