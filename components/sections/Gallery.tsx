"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { AnimatePresence, motion } from "framer-motion";
import { Dumbbell, Heart, Target, Users, Zap } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

type Filter = "All" | "Salle" | "Cardio" | "Cours" | "Boxing" | "Yoga";

const iconMap = {
  Salle: Dumbbell,
  Cardio: Zap,
  Cours: Users,
  Boxing: Target,
  Yoga: Heart,
};

/**
 * Gallery section with category filters and animated placeholders.
 */
export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return gymData.gallery;
    return gymData.gallery.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="gallery" className="bg-[var(--bg-dark)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">NOTRE SALLE</h2>
        </ScrollReveal>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(["All", "Salle", "Cardio", "Cours", "Boxing", "Yoga"] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`min-h-11 rounded-full border px-4 text-sm ${
                filter === item
                  ? "border-[var(--border-accent)] bg-[rgba(239,68,68,0.16)] text-white"
                  : "border-[var(--border)] text-[var(--text-muted)]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:columns-3 lg:block lg:gap-0">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const Icon = iconMap[item.category];
              return (
                <motion.article
                  key={`${item.alt}-${filter}`}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  className="group relative mb-4 h-64 overflow-hidden rounded-2xl border border-[var(--border)] lg:break-inside-avoid"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15" />
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.18),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(249,115,22,0.18),transparent_45%)]" />
                  <div className="relative flex h-full flex-col justify-between p-6">
                    <Icon size={34} className="text-white drop-shadow" />
                    <div>
                      <span className="inline-flex rounded-full border border-[var(--border-accent)] bg-[rgba(10,10,10,0.65)] px-3 py-1 text-xs text-white">
                        {item.category}
                      </span>
                      <p className="mt-3 font-bebas text-3xl text-white">{item.alt}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
