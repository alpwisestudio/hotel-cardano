import type { Metadata, Viewport } from "next";
import { Albert_Sans, Marcellus } from "next/font/google";
import { LangProvider } from "./lang";
import "./globals.css";

// Marcellus sembra inciso come un'insegna su pietra: per il nome e gli orari.
// Albert Sans per il testo, leggibile anche in piccolo sul telefono.
const marcellus = Marcellus({ variable: "--font-marcellus", subsets: ["latin"], weight: "400" });
const albert = Albert_Sans({ variable: "--font-albert", subsets: ["latin"], weight: ["300", "400", "500", "600"] });

export const metadata: Metadata = {
  title: "Hotel Cardano Malpensa · Hotel 4 stelle con navetta per l'aeroporto",
  description:
    "Hotel quattro stelle a Cardano al Campo, vicino a Malpensa: 60 camere, navetta per l'aeroporto dalle 5:00 alle 23:30, reception aperta 24 ore su 24, piscina e garage. Four-star hotel near Milan Malpensa airport with shuttle.",
  // Anteprima per l'hotel: non deve finire nei motori di ricerca.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0D1822",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" suppressHydrationWarning className={`${marcellus.variable} ${albert.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
