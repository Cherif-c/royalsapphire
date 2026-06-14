"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function SectionHeading({
  children,
  className,
  delay = 0.1,
}: SectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay }}
      className={cn(
        "font-display text-4xl font-light leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",
        className,
      )}
    >
      {children}
    </motion.h2>
  );
}
