import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type FlowStep = { label: string; icon?: LucideIcon; note?: string };

export function toSteps(labels: readonly string[]): FlowStep[] {
  return labels.map((label) => ({ label }));
}

/**
 * Vertical system-flow visualization. Nodes connected by an animated rail.
 * Hovering/focusing a node highlights it. Purely presentational + accessible.
 */
export function FlowDiagram({
  steps,
  interactive = true,
  pulseOnMount = false,
}: {
  steps: FlowStep[];
  interactive?: boolean;
  pulseOnMount?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [pulse, setPulse] = useState<number | null>(null);
  const reduce = useReducedMotion();

  // One-time "data pulse" that sweeps through the nodes on mount.
  useEffect(() => {
    if (!pulseOnMount || reduce) return;
    let i = 0;
    setPulse(0);
    const iv = setInterval(() => {
      i += 1;
      if (i >= steps.length) {
        clearInterval(iv);
        setPulse(null);
      } else {
        setPulse(i);
      }
    }, 280);
    return () => clearInterval(iv);
  }, [pulseOnMount, reduce, steps.length]);

  return (
    <ol className="relative">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isActive = active === i || pulse === i;
        const isLast = i === steps.length - 1;
        return (
          <li key={step.label} className="flex gap-4">
            {/* Rail */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                  isActive
                    ? "border-accent/60 bg-accent-soft text-accent"
                    : "border-border bg-surface-2 text-faint"
                }`}
              >
                {Icon ? (
                  <Icon className="h-4 w-4" />
                ) : (
                  <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                )}
              </div>
              {!isLast && (
                <div className="relative my-1 w-px flex-1 overflow-hidden bg-border">
                  {!reduce && (
                    <span
                      className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-accent/70"
                      style={{ animation: `flow-y 2.4s linear ${i * 0.2}s infinite` }}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Node */}
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`mb-3 min-w-0 flex-1 rounded-lg border px-4 py-2.5 transition-colors duration-300 ${
                isActive ? "border-accent/40 bg-surface-2" : "border-border bg-surface"
              } ${interactive ? "cursor-default" : ""}`}
              onMouseEnter={() => interactive && setActive(i)}
              onMouseLeave={() => interactive && setActive(null)}
              tabIndex={interactive ? 0 : -1}
              onFocus={() => interactive && setActive(i)}
              onBlur={() => interactive && setActive(null)}
            >
              <div className="text-sm font-medium text-fg">{step.label}</div>
              {step.note && <div className="mt-0.5 text-xs text-muted">{step.note}</div>}
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
