"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData, PricingPlan } from "@/data/gym";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const cardStyle: Record<PricingPlan["color"], string> = {
  default: "border-[var(--border)]",
  red: "border-red-500 shadow-[var(--shadow-red)]",
  gold: "border-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.2)]",
};

/**
 * Pricing section with three membership plans.
 */
export function Pricing() {
  const plans = [...gymData.pricing].sort((a, b) => Number(b.popular) - Number(a.popular));

  return (
    <section id="pricing" className="bg-[var(--bg-section)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">
            NOS ABONNEMENTS
          </h2>
        </ScrollReveal>

        <motion.div
          className="mt-10 grid gap-5 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className={`relative card-hover rounded-2xl border bg-[var(--bg-card)] p-6 ${cardStyle[plan.color]}`}
            >
              {plan.popular && (
                <span className="absolute -right-2 top-4 rotate-12 rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white">
                  Populaire
                </span>
              )}

              <h3 className="font-bebas text-4xl text-white">{plan.name}</h3>
              <p className="text-sm text-[var(--text-muted)]">{plan.description}</p>
              <div className="mt-4">
                <span className={plan.color === "gold" ? "font-bebas text-6xl text-gradient-gold" : "font-bebas text-6xl text-gradient-fire"}>
                  {plan.price}
                </span>
                <span className="ml-1 text-sm text-[var(--text-muted)]">MAD/{plan.period}</span>
              </div>

              <ul className="mt-5 space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[var(--text-muted)]">
                    <X size={16} className="mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-7 flex min-h-11 w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold text-white ${
                  plan.color === "gold"
                    ? "bg-[var(--gradient-gold)]"
                    : "bg-[var(--gradient-fire)]"
                }`}
              >
                Choisir ce plan
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
