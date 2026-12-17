"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ProjectTransitionProps = {
  activeKey: string;
  children: ReactNode;
  className?: string;
};

export function ProjectTransition({
  activeKey,
  children,
  className,
}: ProjectTransitionProps) {
  return (
    <div className={cn("project-transition", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeKey}
          className="project-transition__item"
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -18, scale: 0.99 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
