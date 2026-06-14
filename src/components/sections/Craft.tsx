"use client";

import { motion } from "framer-motion";
import { craftCriteria } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Craft() {
  return (
    <section id="craft" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,98,0.03),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <SectionLabel className="text-center">The Craft</SectionLabel>
          <SectionHeading className="text-center">
            Four measures
            <br />
            <span className="text-white/40">of perfection.</span>
          </SectionHeading>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/40"
          >
            Every Royal Sapphire Canada stone is graded against the four cardinal
            criteria — and never compromised.
          </motion.p>
        </div>

        <div className="grid gap-px bg-white/5 md:grid-cols-2 lg:grid-cols-4">
          {craftCriteria.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative bg-obsidian p-8 lg:p-10"
            >
              <span className="font-display text-sm text-gold/60">
                — {item.number}
              </span>
              <h4 className="mt-6 font-display text-2xl text-white transition-colors group-hover:text-gold">
                {item.title}
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-white/40">
                {item.description}
              </p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
