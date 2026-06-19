import { EDUCATION, EXPERIENCE, HERO } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  // The two most recent experience entries are still ongoing as of May 2026.
  const currentRoles = EXPERIENCE.slice(0, 2);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="The pivot" title="From the operatory to the dataset." />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal delay={0.1}>
            <blockquote className="balance font-display text-2xl font-medium leading-snug text-ink sm:text-3xl md:text-[2.1rem]">
              &ldquo;{HERO.bio}&rdquo;
            </blockquote>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
              {EDUCATION.map((edu, i) => (
                <div key={edu.degree} className="flex items-center gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                      {edu.date.split("·").pop()?.trim() ?? edu.date}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{edu.degree}</p>
                    <p className="text-sm text-ink-soft">{edu.school}</p>
                  </div>
                  {i < EDUCATION.length - 1 && (
                    <span className="h-px w-10 flex-none bg-line sm:w-16" aria-hidden />
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass rounded-2xl p-7 shadow-soft sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                Currently
              </p>
              <ul className="mt-4 space-y-5">
                {currentRoles.map((role) => (
                  <li key={role.org} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-ink">{role.role}</p>
                    <p className="text-sm text-ink-soft">{role.org}</p>
                    <p className="mt-1 font-mono text-xs text-ink-faint">{role.dateRange}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                Focus areas
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {HERO.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-teal-deep"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
