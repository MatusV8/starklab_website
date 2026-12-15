"use client";

import { motion } from "framer-motion";
import React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Position in its list; later boxes start slightly later (capped at 0.3s). */
  index?: number;
}

/**
 * Fades a box in and slides it up 16px the first time it scrolls into view.
 * Shared by every animated box (events, vacancies, publications, contact,
 * journal club), so the animation is tuned in one place. Safe on the same
 * element as .surface-hover, whose hover lift uses `translate`, not
 * `transform` (see app/globals.css).
 */
export function Reveal({ children, className, index = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
