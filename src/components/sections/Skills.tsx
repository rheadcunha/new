import { ShieldCheck } from "lucide-react";
import { CERTIFICATIONS, SKILLS } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="relative bg-powder py-24 sm:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <SectionHeading
              eyebrow="Tools & methods"
              title="Technical Skills"
              description="The statistical software, research platforms, and mapping tools behind the work in this portfolio."
            />
          </div>

          <div className="space-y-10">
            {SKILLS.map((group, gIdx) => (
              <Reveal key={group.label} delay={Math.min(gIdx * 0.08, 0.32)}>
                <div className="border-b border-line pb-8 last:border-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                    {group.label}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-line bg-surface/70 px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-teal hover:text-teal"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.36}>
              <div className="rounded-2xl bg-surface/70 p-6 shadow-soft">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                    Certifications
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <span
                      key={cert}
                      className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-medium text-teal-deep"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
