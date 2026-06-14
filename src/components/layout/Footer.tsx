"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { footerCollections, footerHouse } from "@/lib/data";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="border-t border-white/5 bg-obsidian">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#" className="group flex flex-col leading-none">
              <span className="font-display text-lg tracking-[0.2em] text-white">
                ROYAL SAPPHIRE
              </span>
              <span className="mt-0.5 text-[10px] uppercase tracking-[0.45em] text-white/40">
                Canada
              </span>
            </a>
            <p className="mt-6 text-sm leading-relaxed text-white/30">
              Rare gemstones and bespoke jewellery, sourced with conscience and
              set by hand in Canada since 1974.
            </p>
          </div>

          <div>
            <h5 className="text-xs uppercase tracking-[0.2em] text-white/30">
              Collections
            </h5>
            <ul className="mt-4 space-y-3">
              {footerCollections.map((item) => (
                <li key={item}>
                  <a
                    href="#collections"
                    className="text-sm text-white/50 transition-colors hover:text-gold"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs uppercase tracking-[0.2em] text-white/30">
              House
            </h5>
            <ul className="mt-4 space-y-3">
              {footerHouse.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                    className="text-sm text-white/50 transition-colors hover:text-gold"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs uppercase tracking-[0.2em] text-white/30">
              The Ledger
            </h5>
            <p className="mt-4 text-sm text-white/30">
              New acquisitions and private previews, twice a season.
            </p>
            {subscribed ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-sm text-gold"
              >
                ✦ Subscribed. Welcome to The Ledger.
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="flex-1 border-b border-white/10 bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/20 focus:border-gold/50"
                />
                <button
                  type="submit"
                  className="ml-4 text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-white/20">
            © 1974–2026 Royal Sapphire Canada. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            GIA Certified · Responsible Jewellery Council Member · Toronto,
            Canada
          </p>
        </div>
      </div>
    </footer>
  );
}
