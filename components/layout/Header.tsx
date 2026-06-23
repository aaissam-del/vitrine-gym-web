"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Flame, Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Accueil", href: "#top" },
  { label: "A Propos", href: "#about" },
  { label: "Programmes", href: "#programs" },
  { label: "Tarifs", href: "#pricing" },
  { label: "Coachs", href: "#coaches" },
  { label: "Contact", href: "#contact" },
];

/**
 * Sticky navigation with desktop and mobile drawer menus.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b border-[var(--border-accent)] bg-[var(--color-primary-soft)] backdrop-blur ${
        scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.45)]" : ""
      }`}
      id="top"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-8 lg:px-16">
        <Link href="#top" className="flex items-center gap-2">
          <span className="rounded-full bg-[var(--gradient-fire)] p-2 text-white">
            <Flame size={18} />
          </span>
          <span className="font-bebas text-3xl leading-none text-white">PowerZone Gym</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white transition hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="min-h-11 rounded-full bg-[var(--gradient-fire)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-red)]"
          >
            Rejoindre
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-accent)] text-[var(--color-accent)] md:hidden"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 right-0 z-50 w-full bg-[var(--bg-dark)] p-8 md:hidden"
          >
            <div className="mb-10 flex items-center justify-between">
              <span className="font-bebas text-4xl text-white">Menu</span>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-accent)] text-[var(--color-accent)]"
                onClick={() => setOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-bebas text-4xl text-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-10 space-y-3">
              <a
                href="tel:+2126XXXXXXXX"
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3"
              >
                <Phone size={18} className="text-[var(--color-accent)]" />
                <span>Appeler</span>
              </a>
              <a
                href="https://wa.me/2126XXXXXXXX"
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3"
              >
                <MessageCircle size={18} className="text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[var(--gradient-fire)] px-4 py-3 font-semibold text-white"
              >
                Rejoindre
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
}
