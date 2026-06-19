"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileDown, Linkedin, Mail, Phone } from "lucide-react";
import { CONTACT } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-mist via-surface to-powder px-6 py-16 sm:px-12 sm:py-20">
          <motion.div
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-coral-soft blur-3xl"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />

          <div className="relative">
            <SectionHeading eyebrow="Get in touch" title="Let's connect" align="left" />

            <Reveal delay={0.1}>
              <p className="balance mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                {CONTACT.blurb}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper shadow-soft transition-all duration-300 hover:bg-teal hover:shadow-glow"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.phone.href}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
                >
                  <Phone className="h-4 w-4" />
                  {CONTACT.phone.display}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors duration-300 hover:text-teal"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={CONTACT.cvUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors duration-300 hover:text-teal"
                >
                  <FileDown className="h-4 w-4" />
                  Download CV
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
