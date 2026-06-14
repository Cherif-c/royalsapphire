"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Collections() {
  return (
    <section id="collections" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 max-w-3xl">
          <SectionLabel>The Collections</SectionLabel>
          <SectionHeading>
            Curated by rarity,
            <br />
            <span className="text-white/40">set by hand.</span>
          </SectionHeading>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-white/40"
          >
            Four houses of stone, each governed by a singular obsession — colour,
            fire, provenance, and permanence.
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, i) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-40`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div
                    className="mb-3 h-px w-8 transition-all duration-500 group-hover:w-16"
                    style={{ backgroundColor: collection.accent }}
                  />
                  <h3 className="font-display text-2xl text-white">
                    {collection.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {collection.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-white/50 transition-colors group-hover:text-gold">
                    Discover
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
