import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PowerZone Gym | Salle de Sport Casablanca",
  description:
    "PowerZone Gym: musculation, cardio, cours collectifs, coaching premium a Casablanca.",
};

/**
 * Root layout that loads global styles and fonts.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${bebas.variable} bg-[var(--bg-dark)] text-[var(--text-light)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
