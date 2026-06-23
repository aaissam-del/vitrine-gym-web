"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

/**
 * Testimonials section with animated cards.
 */
export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[var(--bg-section)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">
            ILS NOUS FONT CONFIANCE
          </h2>
        </ScrollReveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="mt-10 grid gap-5 lg:grid-cols-3"
        >
          {gymData.testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={{
                hidden: { opacity: 0, x: index % 2 === 0 ? -24 : 24 },
                show: { opacity: 1, x: 0 },
              }}
              className="card-hover rounded-2xl border-l-4 border-l-[var(--color-accent)] border border-[var(--border)] bg-[var(--bg-card)] p-6"
            >
              <div className="mb-3 flex gap-1 text-[var(--color-accent)]">
                {Array.from({ length: item.rating }).map((_, starIndex) => (
                  <Star key={starIndex} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-[var(--text-light)]">{item.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gradient-fire)] font-bebas text-xl text-white">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{item.duration}</p>
                </div>
              </div>
              <span className="mt-3 inline-flex rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-muted)]">
                {item.program}
              </span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
