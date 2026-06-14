"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { stones } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StoneFinder() {
  const [active, setActive] = useState(stones[0]);

  return (
    <section id="stones" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <SectionLabel>The Stones</SectionLabel>
          <SectionHeading>
            Know what you
            <br />
            <span className="text-white/40">wear.</span>
          </SectionHeading>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-white/40"
          >
            Select a stone to explore its character — origin, hardness, and the
            lore behind it.
          </motion.p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Stone selector */}
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3">
            {stones.map((stone) => (
              <button
                key={stone.id}
                type="button"
                onClick={() => setActive(stone)}
                className="group relative aspect-square overflow-hidden rounded-sm transition-all"
              >
                <Image
                  src={stone.image}
                  alt={stone.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="120px"
                />
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    active.id === stone.id
                      ? "ring-2 ring-offset-2 ring-offset-obsidian"
                      : "opacity-60 group-hover:opacity-100"
                  }`}
                  style={{
                    boxShadow:
                      active.id === stone.id
                        ? `0 0 30px ${stone.color}40`
                        : undefined,
                    outlineColor: active.id === stone.id ? stone.color : undefined,
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 to-transparent p-2">
                  <span className="text-[10px] uppercase tracking-wider text-white/80">
                    {stone.name}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Stone detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-center"
            >
              <div
                className="mb-4 h-1 w-12 rounded-full"
                style={{ backgroundColor: active.color }}
              />
              <h3 className="font-display text-4xl text-white lg:text-5xl">
                {active.name}
              </h3>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                    Origin
                  </p>
                  <p className="mt-1 font-display text-lg text-white/80">
                    {active.origin}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                    Hardness
                  </p>
                  <p className="mt-1 font-display text-lg text-white/80">
                    {active.hardness}
                  </p>
                </div>
              </div>

              <p className="mt-8 text-lg leading-relaxed text-white/50 italic">
                &ldquo;{active.lore}&rdquo;
              </p>

              <div className="relative mt-10 aspect-video overflow-hidden rounded-sm">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0 mix-blend-overlay opacity-30"
                  style={{ backgroundColor: active.color }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
