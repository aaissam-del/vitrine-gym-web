import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gymData } from "@/data/gym";
import { Clock3, MessageCircle } from "lucide-react";

const weekly = [
  { day: "Lundi", slot: "07h - 08h", class: "HIIT", color: "bg-red-600" },
  { day: "Mardi", slot: "18h - 19h", class: "CrossFit", color: "bg-orange-500" },
  { day: "Mercredi", slot: "19h - 20h", class: "Yoga", color: "bg-emerald-600" },
  { day: "Jeudi", slot: "20h - 21h", class: "Boxing", color: "bg-amber-500" },
  { day: "Vendredi", slot: "18h - 19h", class: "Circuit", color: "bg-red-700" },
  { day: "Samedi", slot: "10h - 11h", class: "Zumba", color: "bg-pink-600" },
];

/**
 * Schedule section with opening hours and class timetable.
 */
export function Schedule() {
  return (
    <section id="schedule" className="bg-[var(--bg-dark)] px-4 py-20 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-center font-bebas text-4xl text-white sm:text-5xl lg:text-6xl">
            HORAIRES & PLANNING
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="space-y-3">
              {Object.values(gymData.schedule).map((item) => (
                <article
                  key={item.days}
                  className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 font-semibold text-white">
                      <Clock3 size={16} className="text-[var(--color-accent)]" />
                      {item.days}
                    </p>
                    <p className="font-bebas text-3xl text-gradient-fire">{item.hours}</p>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
              <table className="min-w-[520px] w-full text-sm">
                <thead>
                  <tr className="text-left text-[var(--text-muted)]">
                    <th className="pb-3">Jour</th>
                    <th className="pb-3">Horaire</th>
                    <th className="pb-3">Cours</th>
                  </tr>
                </thead>
                <tbody>
                  {weekly.map((item) => (
                    <tr key={item.day} className="border-t border-[var(--border)]">
                      <td className="py-3">{item.day}</td>
                      <td className="py-3">{item.slot}</td>
                      <td className="py-3">
                        <span className={`rounded-full px-3 py-1 text-xs text-white ${item.color}`}>
                          {item.class}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a
              href="https://wa.me/2126XXXXXXXX"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} /> Voir le planning complet
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
