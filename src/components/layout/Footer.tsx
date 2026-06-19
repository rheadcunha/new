import { ArrowUpRight } from "lucide-react";
import { CONTACT, FOOTER_NOTE, NAV_LINKS, SITE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-xl font-medium text-ink">{SITE.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {SITE.role}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
                Navigate
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_LINKS.slice(0, 4).map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-teal"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
                Connect
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-sm text-ink-soft transition-colors hover:text-teal"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm text-ink-soft transition-colors hover:text-teal"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.cvUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm text-ink-soft transition-colors hover:text-teal"
                  >
                    Download CV <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="baseline-rule mt-10" />

        <div className="mt-6 flex flex-col gap-2 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{FOOTER_NOTE}</p>
          <p>Designed &amp; built with Next.js, Tailwind CSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
