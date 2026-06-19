"use client";

import { motion } from "framer-motion";

const points = [
  { x: 0.18, y: 0.22, r: 5, ciLeft: 0.08, ciRight: 0.34 },
  { x: 0.62, y: 0.36, r: 7, ciLeft: 0.42, ciRight: 0.82 },
  { x: 0.34, y: 0.5, r: 4, ciLeft: 0.22, ciRight: 0.5 },
  { x: 0.78, y: 0.64, r: 6, ciLeft: 0.58, ciRight: 0.94 },
  { x: 0.46, y: 0.78, r: 5, ciLeft: 0.3, ciRight: 0.64 },
  { x: 0.26, y: 0.9, r: 4, ciLeft: 0.12, ciRight: 0.42 },
];

/**
 * A quiet, abstract nod to a forest plot — point estimates with confidence
 * intervals along a reference line. Purely decorative; values are not data.
 */
export function EvidencePlot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <line
        x1="200"
        y1="20"
        x2="200"
        y2="380"
        stroke="var(--line)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      {points.map((p, i) => {
        const cx = p.x * 400;
        const cy = p.y * 400;
        const x1 = p.ciLeft * 400;
        const x2 = p.ciRight * 400;
        return (
          <g key={i}>
            <motion.line
              x1={x1}
              y1={cy}
              x2={x2}
              y2={cy}
              stroke="var(--teal)"
              strokeWidth="1.5"
              strokeOpacity="0.45"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx={cx}
              cy={cy}
              r={p.r}
              fill={i % 3 === 0 ? "var(--coral)" : "var(--teal)"}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + i * 0.12,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
