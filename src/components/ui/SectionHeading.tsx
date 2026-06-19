import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "inverted";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      <Reveal>
        <div className="flex items-center gap-3" style={{ justifyContent: align === "center" ? "center" : "flex-start" }}>
          <span className="h-px w-6 bg-teal" aria-hidden />
          <span
            className={cn(
              "font-mono text-[11px] uppercase tracking-[0.18em]",
              tone === "inverted" ? "text-ink-soft" : "text-teal"
            )}
          >
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="balance mt-4 font-display text-[2rem] font-medium leading-[1.1] tracking-tightest text-ink sm:text-[2.75rem] md:text-[3.25rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
