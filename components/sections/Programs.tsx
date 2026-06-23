"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData, Program } from "@/data/gym";
import { motion } from "framer-motion";
import { ArrowRight, Dumbbell, Heart, Target, Trophy, Users, Zap } from "lucide-react";

const iconMap = {
  Dumbbell,
  Zap,
  Users,
  Target,
  Heart,
  Trophy,
};

const colorMap: Record<Program["color"], string> = {
  red: "border-t-red-500",
  orange: "border-t-orange-500",
  yellow: "border-t-yellow-500",
  purple: "border-t-purple-500",
  gold: "border-t-amber-500",
};

/**
 * Programs section with service cards and hover interactions.
 */
export function Programs() {
  return (
    <section id="programs" className="bg-[var(--bg-dark)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">
            NOS PROGRAMMES
          </h2>
        </ScrollReveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {gymData.programs.map((program) => {
            const Icon = iconMap[program.icon];

            return (
              <motion.article
                key={program.title}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`card-hover rounded-2xl border border-[var(--border)] border-t-4 bg-[var(--bg-card)] p-6 ${colorMap[program.color]}`}
              >
                <div className="mb-4 inline-flex rounded-full bg-[rgba(239,68,68,0.14)] p-3">
                  <Icon size={22} className="text-[var(--color-accent)]" />
                </div>
                <h3 className="font-bebas text-3xl text-white">{program.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{program.description}</p>
                <span className="mt-4 inline-flex rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-light)]">
                  {program.sessions}
                </span>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]"
                >
                  En savoir plus <ArrowRight size={14} />
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
