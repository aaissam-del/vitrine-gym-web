import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { Clock3, Dumbbell, Users, Zap } from "lucide-react";
import Image from "next/image";

/**
 * About section presenting gym identity and quick metrics.
 */
export function About() {
  const stats = [
    { label: "Membres", value: gymData.gym.members, icon: Users },
    { label: "Coachs", value: gymData.gym.coaches, icon: Users },
    { label: "Equipements", value: gymData.gym.equipment, icon: Dumbbell },
    { label: "Programmes", value: "30+", icon: Zap },
  ];
  const aboutImages = [
    {
      src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80",
      alt: "Entrainement fonctionnel",
    },
    {
      src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80",
      alt: "Zone cardio moderne",
    },
    {
      src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
      alt: "Coaching personnel",
    },
  ];

  return (
    <section id="about" className="stripe-overlay bg-[var(--bg-section)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <ScrollReveal>
          <div className="relative">
            <div className="rounded-3xl border border-[var(--border-accent)] bg-[linear-gradient(145deg,rgba(239,68,68,0.25),rgba(0,0,0,0.92))] p-2">
              <Image
                src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1200&q=80"
                alt="Interieur de la salle"
                width={900}
                height={700}
                className="h-auto w-full rounded-[18px] object-cover"
              />
            </div>
            <span className="absolute -bottom-4 left-4 rounded-full bg-[var(--gradient-fire)] px-4 py-2 text-xs font-semibold text-white">
              Depuis {gymData.gym.founded}
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {aboutImages.map((image) => (
              <div
                key={image.alt}
                className="card-hover relative h-40 overflow-hidden rounded-2xl border border-[var(--border)]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <p className="absolute bottom-2 left-3 text-xs font-semibold text-white">{image.alt}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <span className="inline-flex rounded-full border border-[var(--border-accent)] bg-[rgba(239,68,68,0.08)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
            A Propos de Nous
          </span>
          <h2 className="mt-4 font-bebas text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
            PLUS QU&apos;UNE SALLE, UNE COMMUNAUTE
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            PowerZone Gym est un espace ou performance et bien-etre se rencontrent. Nous
            accompagnons chaque membre avec une approche personnalisee, des coachs certifies et
            une energie collective unique.
          </p>
          <p className="mt-3 text-[var(--text-muted)]">
            Notre mission est simple: offrir un environnement premium, motivant et accessible pour
            atteindre vos objectifs physiques et mentaux durablement.
          </p>
          <p className="mt-3 text-[var(--text-muted)]">
            Que vous debutiez ou que vous soyez athlete confirme, vous trouverez ici votre rythme,
            votre plan et votre communaute.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
              >
                <stat.icon size={18} className="text-[var(--color-accent)]" />
                <p className="mt-3 font-bebas text-3xl text-white">{stat.value}</p>
                <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="mb-3 flex items-center gap-2 font-semibold text-white">
              <Clock3 size={16} className="text-[var(--color-accent)]" /> Apercu Horaires
            </p>
            {Object.values(gymData.schedule).map((entry) => (
              <div key={entry.days} className="flex items-center justify-between py-1 text-sm">
                <span className="text-[var(--text-muted)]">{entry.days}</span>
                <span>{entry.hours}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
