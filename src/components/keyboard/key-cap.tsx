"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { KeyDef } from "./layout";

const GAP = 6; // px, must match the gap used between keys in a row

type KeyCapProps = {
  def: KeyDef;
  /** Currently held down */
  active: boolean;
  /** Pressed at least once this session */
  tested: boolean;
};

export function KeyCap({ def, active, tested }: KeyCapProps) {
  const w = def.w ?? 1;
  // Width accounts for the gaps that a multi-unit key visually swallows.
  const width = `calc(var(--u) * ${w} + ${GAP * (w - 1)}px)`;

  return (
    <motion.div
      style={{ width }}
      className="relative shrink-0"
      animate={{ y: active ? 2 : 0 }}
      transition={{ type: "spring", stiffness: 900, damping: 28 }}
    >
      <div
        data-active={active}
        data-tested={tested}
        className={cn(
          "flex h-[var(--u)] select-none flex-col items-center justify-center rounded-md border text-[0.7rem] font-medium leading-none transition-colors duration-150",
          "border-border bg-card text-muted-foreground shadow-[0_2px_0_0_var(--border)]",
          def.accent && "text-[0.62rem] text-foreground/70",
          tested && "border-primary/40 text-foreground",
          active &&
            "border-primary bg-primary text-primary-foreground shadow-[0_0_0_0_var(--primary)]",
        )}
      >
        {def.sub ? (
          <>
            <span className="text-[0.62rem] opacity-70">{def.sub}</span>
            <span className="text-[0.78rem]">{def.label}</span>
          </>
        ) : (
          <span>{def.label}</span>
        )}
      </div>

      {/* Subtle glow pulse on press */}
      {active && (
        <motion.span
          initial={{ opacity: 0.55, scale: 0.85 }}
          animate={{ opacity: 0, scale: 1.35 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-md bg-primary/40 blur-[2px]"
        />
      )}
    </motion.div>
  );
}
