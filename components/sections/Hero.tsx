"use client";

import { gymData } from "@/data/gym";
import { motion } from "framer-motion";
import { ArrowRight, Award, BadgeCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  value: number;
  suffix?: string;
}

/**
 * Animated numeric counter that starts when visible.
 */
function Counter({ value, suffix = "" }: CounterProps) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const current = ref.current;
    if (!current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 40;
    const interval = setInterval(() => {
      frame += 1;
      const next = Math.round((frame / totalFrames) * value);
      setDisplay(next);
      if (frame >= totalFrames) clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, [started, value]);

  return (
    <span ref={ref} className="font-bebas text-4xl leading-none text-gradient-fire">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Hero section with intro message, stats and call-to-actions.
 */
export function Hero() {
  const stats = [
    { label: "Membres", value: 1200, suffix: "+" },
    { label: "Coachs", value: 8, suffix: "" },
    { label: "Programmes", value: 30, suffix: "+" },
    { label: "Annees", value: 8, suffix: "" },
  ];

  return (
    <section className="stripe-overlay relative overflow-hidden px-4 pb-16 pt-24 md:px-8 lg:min-h-screen lg:px-16 lg:pt-28">
      <div className="particle-bg absolute inset-0" />
      <div className="orb-red" />
      <div className="orb-orange" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-5 lg:items-center">
        <motion.div
          className="order-2 lg:order-1 lg:col-span-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mb-4 inline-flex rounded-full border border-[var(--border-accent)] bg-[rgba(239,68,68,0.1)] px-4 py-2 text-xs font-semibold text-[var(--color-accent)]"
          >
            🔥 #1 Salle de Sport a Casablanca
          </motion.div>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="font-bebas text-5xl leading-none text-white sm:text-6xl lg:text-8xl"
          >
            FORGEZ VOTRE CORPS. FORGEZ VOTRE DESTIN.
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 max-w-xl text-base text-[var(--text-muted)] md:text-lg"
          >
            {gymData.gym.description}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            <Link
              href="#contact"
              className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--gradient-fire)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-red)]"
            >
              Commencer Maintenant <ArrowRight size={16} />
            </Link>
            <Link
              href="#pricing"
              className="flex min-h-11 items-center justify-center rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white"
            >
              Voir les Tarifs
            </Link>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border)] bg-[rgba(17,17,17,0.8)] p-4 md:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-1 text-xs uppercase tracking-wide text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {["Equipement Pro", "Coachs Certifies", "Ouvert 7j/7"].map((badge) => (
              <span
                key={badge}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs"
              >
                {badge === "Equipement Pro" && <Award size={14} className="text-[var(--color-accent)]" />}
                {badge === "Coachs Certifies" && (
                  <BadgeCheck size={14} className="text-[var(--color-accent)]" />
                )}
                {badge === "Ouvert 7j/7" && <ShieldCheck size={14} className="text-[var(--color-accent)]" />}
                {badge}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 relative mx-auto w-full max-w-md lg:order-2 lg:col-span-2"
        >
          <div className="rounded-3xl border border-[var(--border-accent)] bg-[linear-gradient(155deg,rgba(239,68,68,0.28),rgba(0,0,0,0.9))] p-2 shadow-[var(--shadow-red)]">
            <Image
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
              alt="Apercu de la salle"
              width={900}
              height={700}
              className="h-auto w-full rounded-[18px] object-cover"
              priority
            />
          </div>

          <motion.div
            className="absolute -left-3 top-8 rounded-full bg-[var(--gradient-fire)] px-4 py-2 text-xs font-semibold text-white"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🔥 -15% ce mois
          </motion.div>
          <motion.div
            className="absolute -bottom-4 right-0 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 text-xs"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: 0.2 }}
          >
            ✅ 1200+ membres actifs
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
