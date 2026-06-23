import Link from "next/link";

/**
 * Fallback 404 page.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--bg-dark)] px-4 text-center">
      <div>
        <h1 className="font-bebas text-6xl text-white">404</h1>
        <p className="mt-2 text-[var(--text-muted)]">La page demandee est introuvable.</p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gradient-fire)] px-6 py-3 text-sm font-semibold text-white"
        >
          Retour a l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
