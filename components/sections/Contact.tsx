"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { motion } from "framer-motion";
import { AtSign, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";

/**
 * Contact section with info cards and animated form.
 */
export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2400);
  };

  return (
    <section id="contact" className="bg-[var(--bg-section)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">
            REJOIGNEZ-NOUS
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="space-y-4">
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                <p className="flex items-center gap-2 font-semibold text-white">
                  <MapPin size={16} className="text-[var(--color-accent)]" /> Adresse
                </p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{gymData.gym.address}</p>
              </article>
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
                <a href={`tel:${gymData.gym.phone}`} className="flex items-center gap-2 font-semibold text-white">
                  <Phone size={16} className="text-[var(--color-accent)]" /> {gymData.gym.phone}
                </a>
                <a
                  href={`mailto:${gymData.gym.email}`}
                  className="mt-3 flex items-center gap-2 text-sm text-[var(--text-muted)]"
                >
                  <Mail size={16} className="text-[var(--color-accent)]" /> {gymData.gym.email}
                </a>
              </article>

              <a
                href={`https://wa.me/${gymData.contact.whatsapp.replace(/\D/g, "")}`}
                className="flex min-h-11 items-center justify-center rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
              >
                WhatsApp Direct
              </a>

              <div className="flex gap-3">
                <a href={gymData.gym.instagram} className="rounded-full border border-[var(--border)] p-3">
                  <AtSign size={16} className="text-[var(--color-accent)]" />
                </a>
                <a href={gymData.gym.facebook} className="rounded-full border border-[var(--border)] p-3">
                  <Globe size={16} className="text-[var(--color-accent)]" />
                </a>
              </div>

              <iframe
                title="Google Maps PowerZone"
                src={gymData.gym.mapEmbedUrl}
                className="h-64 w-full rounded-2xl border border-[var(--border-accent)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <form
              action={gymData.contact.formAction}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Nom
                  <input
                    required
                    name="name"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </label>
                <label className="text-sm">
                  Telephone
                  <input
                    required
                    name="phone"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </label>
                <label className="text-sm sm:col-span-2">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </label>
                <label className="text-sm sm:col-span-2">
                  Programme interesse
                  <select
                    required
                    name="program"
                    className="mt-1 min-h-11 w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 focus:border-[var(--color-accent)] focus:outline-none"
                  >
                    <option value="">Choisir un programme</option>
                    {gymData.programs.map((program) => (
                      <option key={program.title} value={program.title}>
                        {program.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm sm:col-span-2">
                  Message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2 focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </label>
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="mt-5 flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--gradient-fire)] px-4 py-3 font-semibold text-white"
              >
                Envoyer
              </motion.button>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={submitted ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                className="mt-3 text-sm text-emerald-400"
              >
                Message envoye avec succes.
              </motion.p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
