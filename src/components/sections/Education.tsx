import { ArrowUpRight, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Academic background" title="Education" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {EDUCATION.map((edu, index) => (
            <Reveal key={edu.degree} delay={index * 0.08}>
              <a
                href={edu.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lift sm:p-8"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-teal">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal" />
                </div>

                <h3 className="mt-5 font-display text-xl font-medium text-ink">{edu.degree}</h3>
                <p className="mt-1 text-sm font-medium text-teal">{edu.school}</p>
                <p className="mt-2 text-sm text-ink-soft">{edu.date}</p>
                <p className="figure mt-1 text-sm text-ink-soft">{edu.gpa}</p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {edu.focus.map((f) => (
                    <Tag key={f}>{f}</Tag>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
