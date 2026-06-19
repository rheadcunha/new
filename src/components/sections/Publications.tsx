import { ArrowUpRight } from "lucide-react";
import { PUBLICATIONS } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Publications() {
  return (
    <section id="publications" className="relative bg-mist py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Peer-reviewed work" title="Publications" />

        <div className="mt-16 space-y-5">
          {PUBLICATIONS.map((pub, index) => (
            <Reveal key={pub.url} delay={index * 0.08}>
              <a
                href={pub.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex flex-col gap-3 rounded-2xl border border-line bg-surface/60 p-7 transition-all duration-300 hover:border-teal/40 hover:shadow-soft sm:flex-row sm:items-start sm:justify-between sm:p-8"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                    {pub.venue} · {pub.year}
                  </p>
                  <h3 className="balance mt-3 max-w-2xl font-display text-lg font-medium leading-snug text-ink sm:text-xl">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{pub.authors}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 flex-none text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
