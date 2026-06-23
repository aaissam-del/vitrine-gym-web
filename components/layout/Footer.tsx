import { AtSign, Flame, MapPin, Phone } from "lucide-react";
import Link from "next/link";

/**
 * Footer with brand, quick links and contact details.
 */
export function Footer() {
  return (
    <footer className="border-t border-[var(--border-accent)] bg-[var(--bg-dark)] px-4 py-12 md:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full bg-[var(--gradient-fire)] p-2 text-white">
              <Flame size={18} />
            </span>
            <span className="font-bebas text-3xl text-white">PowerZone Gym</span>
          </div>
          <p className="max-w-xs text-sm text-[var(--text-muted)]">
            Forge Your Body. Forge Your Mind. Votre energie premium au coeur de Casablanca.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="#" className="rounded-full border border-[var(--border)] p-2 text-[var(--text-light)]">
              <AtSign size={16} />
            </a>
            <a href="#" className="rounded-full border border-[var(--border)] p-2 text-[var(--text-light)]">
              <Flame size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-bebas text-2xl text-white">Liens Rapides</h3>
          <div className="mt-4 space-y-2 text-sm">
            {[
              ["A Propos", "#about"],
              ["Programmes", "#programs"],
              ["Tarifs", "#pricing"],
              ["Coachs", "#coaches"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <div key={href}>
                <Link href={href} className="text-[var(--text-muted)] transition hover:text-white">
                  {label}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bebas text-2xl text-white">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-[var(--color-accent)]" />
              <span>123 Boulevard Zerktouni, Casablanca</span>
            </div>
            <div className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 text-[var(--color-accent)]" />
              <span>+212 6XX XXX XXX</span>
            </div>
            <p>Ouvert 7j/7 de 06h00 a 23h00</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-[var(--border)] pt-5 text-center text-xs text-[var(--text-muted)]">
        <p>© {new Date().getFullYear()} PowerZone Gym. Site realise par Aymane Aissam.</p>
      </div>
    </footer>
  );
}
