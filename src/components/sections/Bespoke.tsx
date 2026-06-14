"use client";

import { motion } from "framer-motion";
import { bespokeSteps } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Bespoke() {
  return (
    <section id="bespoke" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionLabel>Bespoke</SectionLabel>
            <SectionHeading>
              Commissioned
              <br />
              <span className="text-white/40">for you alone.</span>
            </SectionHeading>

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 border-l-2 border-gold/30 pl-6"
            >
              <p className="font-display text-xl italic leading-relaxed text-white/70">
                &ldquo;They did not sell me a ring. They composed one.&rdquo;
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.2em] text-white/30">
                — A bespoke client, Toronto
              </footer>
            </motion.blockquote>
          </div>

          <div className="space-y-0">
            {bespokeSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group border-b border-white/5 py-8 first:pt-0 last:border-b-0"
              >
                <div className="flex gap-6">
                  <span className="font-display text-3xl text-gold/30 transition-colors group-hover:text-gold">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="font-display text-xl text-white">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/40">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
