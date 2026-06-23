"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { motion } from "framer-motion";
import { AtSign } from "lucide-react";

/**
 * Coaches section listing trainers and their expertise.
 */
export function Coaches() {
  return (
    <section id="coaches" className="bg-[var(--bg-section)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">NOS COACHS</h2>
        </ScrollReveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {gymData.coaches.map((coach) => (
            <motion.article
              key={coach.name}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4 }}
              className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--gradient-fire)] font-bebas text-2xl text-white">
                {coach.avatar}
              </div>
              <h3 className="mt-4 font-bebas text-3xl text-white">{coach.name}</h3>
              <span className="mt-1 inline-flex rounded-full border border-[var(--border-accent)] bg-[rgba(239,68,68,0.1)] px-3 py-1 text-xs text-[var(--color-accent)]">
                {coach.specialty}
              </span>
              <p className="mt-3 text-sm text-[var(--text-muted)]">Experience: {coach.experience}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {coach.certifications.map((cert) => (
                  <span key={cert} className="rounded-full border border-[var(--border)] px-2 py-1 text-xs">
                    {cert}
                  </span>
                ))}
              </div>

              <a href={coach.instagram} className="mt-4 inline-flex text-[var(--color-accent)]" aria-label="Instagram coach">
                <AtSign size={18} />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
