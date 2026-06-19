"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight, FileDown, Mail } from "lucide-react";
import { HERO } from "@/data/profile";
import { EvidencePlot } from "@/components/ui/EvidencePlot";

function AnimatedWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.85,
              delay: 0.15 + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const blobY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 120]);
  const plotY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100vh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient pastel gradient field */}
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute -top-32 left-[-10%] h-[420px] w-[420px] rounded-full bg-mist blur-3xl" />
        <div className="absolute top-1/3 right-[-10%] h-[480px] w-[480px] rounded-full bg-powder blur-3xl" />
        <div className="absolute bottom-[-15%] left-1/4 h-[360px] w-[360px] rounded-full bg-coral-soft blur-3xl opacity-60" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-line rounded-full bg-teal" />
              </span>
              {HERO.eyebrow}
            </motion.div>

            <h1 className="mt-7 max-w-3xl font-display text-[2.6rem] font-medium leading-[1.05] tracking-tightest text-ink sm:text-[3.4rem] md:text-[4.2rem]">
              <AnimatedWords text={HERO.headlineLead} />
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block italic text-teal"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  {HERO.headlineEmphasis}
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  &nbsp;that drives decisions.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
            >
              {HERO.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {HERO.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-ink-soft"
                >
                  {area}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.94, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={HERO.ctaPrimary.href}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper shadow-soft transition-all duration-300 hover:bg-teal hover:shadow-glow"
              >
                <Mail className="h-4 w-4" />
                {HERO.ctaPrimary.label}
              </a>
              <a
                href={HERO.ctaSecondary.href}
                className="group inline-flex items-center gap-1.5 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-teal hover:text-teal"
              >
                {HERO.ctaSecondary.label}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={HERO.ctaTertiary.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors duration-300 hover:text-teal"
              >
                <FileDown className="h-4 w-4" />
                {HERO.ctaTertiary.label}
              </a>
            </motion.div>
          </div>

          <motion.div
            style={{ y: plotY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center sm:flex"
          >
            <div className="glass absolute inset-0 rounded-[2rem]" />
            <EvidencePlot className="relative h-[78%] w-[78%]" />
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Estimate · 95% CI
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4"
        >
          {HERO.stats.map((stat) => (
            <div key={stat.label} className="bg-surface/70 px-5 py-6 backdrop-blur-sm">
              <p className="figure text-2xl font-semibold text-ink sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs leading-snug text-ink-soft sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">Scroll</span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-ink-faint" />
        </motion.div>
      </motion.div>
    </section>
  );
}
