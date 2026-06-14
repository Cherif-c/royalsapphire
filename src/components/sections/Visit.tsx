"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Clock, Send } from "lucide-react";
import { interests, budgets } from "@/lib/data";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Visit() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="visit" className="relative py-32 lg:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.08),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionLabel>Visit</SectionLabel>
            <SectionHeading>
              Book a private
              <br />
              <span className="text-white/40">viewing.</span>
            </SectionHeading>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-white/40"
            >
              Our atelier is by appointment only. Tell us what you&apos;re
              seeking, and we&apos;ll prepare a selection before you arrive.
            </motion.p>

            <div className="mt-12 space-y-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                    Atelier
                  </p>
                  <p className="mt-1 text-white/70">
                    112 King Street West, Suite 40
                    <br />
                    Toronto, Ontario
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                    Enquiries
                  </p>
                  <a
                    href="mailto:atelier@royalsapphirecanada.com"
                    className="mt-1 text-white/70 transition-colors hover:text-gold"
                  >
                    atelier@royalsapphirecanada.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                    Hours
                  </p>
                  <p className="mt-1 text-white/70">
                    Tuesday – Saturday · 10am – 6pm
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm lg:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[400px] flex-col items-center justify-center text-center"
              >
                <span className="mb-4 text-2xl text-gold">✦</span>
                <p className="font-display text-xl text-white/80">
                  Thank you. Our atelier will be in touch within one business
                  day.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/30"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition-colors focus:border-gold/50"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/30"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition-colors focus:border-gold/50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="interest"
                    className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/30"
                  >
                    Interest
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full border-b border-white/10 bg-transparent py-3 text-white outline-none transition-colors focus:border-gold/50"
                  >
                    {interests.map((item) => (
                      <option key={item} value={item} className="bg-obsidian">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Budget
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((budget) => (
                      <label
                        key={budget}
                        className="cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="budget"
                          value={budget}
                          className="peer sr-only"
                          defaultChecked={budget === budgets[1]}
                        />
                        <span className="inline-block border border-white/10 px-4 py-2 text-xs text-white/50 transition-all peer-checked:border-gold/50 peer-checked:bg-gold/10 peer-checked:text-gold hover:border-white/20">
                          {budget}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-white/30"
                  >
                    Tell us what you&apos;re seeking
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full resize-none border-b border-white/10 bg-transparent py-3 text-white outline-none transition-colors focus:border-gold/50"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 border border-gold/40 bg-gold/10 py-4 text-xs uppercase tracking-[0.25em] text-gold transition-all hover:bg-gold hover:text-obsidian"
                >
                  Request Appointment
                  <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
