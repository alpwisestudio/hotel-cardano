"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Italiano o inglese: tanti ospiti arrivano da Malpensa e non parlano italiano.
// La scelta resta salvata nel telefono. Senza JS si vede l'italiano.
type Lang = "it" | "en";
const Ctx = createContext<{ lang: Lang; set: (l: Lang) => void }>({ lang: "it", set: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("it");
  useEffect(() => {
    const id = setTimeout(() => {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "it") setLang(saved);
      else if (!navigator.language.toLowerCase().startsWith("it")) setLang("en");
    });
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const set = (l: Lang) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };
  return <Ctx.Provider value={{ lang, set }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx).lang;

export function T({ it, en }: { it: ReactNode; en: ReactNode }) {
  return <>{useLang() === "en" ? en : it}</>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, set } = useContext(Ctx);
  return (
    <div role="group" aria-label="Lingua / Language" className={`lang ${className}`}>
      {(["it", "en"] as const).map((l, i) => (
        <span key={l}>
          {i > 0 && <span aria-hidden> / </span>}
          <button type="button" onClick={() => set(l)} aria-pressed={lang === l}>
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
