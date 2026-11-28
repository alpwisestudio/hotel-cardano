"use client";

import { useEffect, useState } from "react";
import { useLang } from "./lang";

// Anteprima del modulo di prenotazione. Nel sito vero apre il motore BookingExpert
// dell'hotel (hotel 7805) con le date e gli ospiti scelti qui.

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (s: string, n: number) => {
  const d = new Date(`${s}T12:00:00`);
  d.setDate(d.getDate() + n);
  return iso(d);
};

export function Booking({ id }: { id?: string }) {
  const lang = useLang();
  const it = lang === "it";
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // dopo il primo disegno: la data dipende dal telefono, non dal server
    const t = setTimeout(() => {
      const today = iso(new Date());
      setFrom(today);
      setTo(addDays(today, 1));
    });
    return () => clearTimeout(t);
  }, []);

  const nights = from && to ? Math.round((new Date(`${to}T12:00:00`).getTime() - new Date(`${from}T12:00:00`).getTime()) / 864e5) : 0;
  const ok = nights > 0;

  const fmt = (s: string) =>
    s ? new Date(`${s}T12:00:00`).toLocaleDateString(it ? "it-IT" : "en-GB", { weekday: "short", day: "numeric", month: "short" }) : "";

  return (
    <div id={id}>
      <form
        className="strip"
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) setSent(true);
        }}
      >
        <label className="f">
          <span className="lab">{it ? "Arrivo" : "Check-in"}</span>
          <input
            type="date"
            onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
            value={from}
            onChange={(e) => {
              const v = e.target.value;
              setFrom(v);
              setSent(false);
              if (v && (!to || to <= v)) setTo(addDays(v, 1));
            }}
            required
          />
          <b aria-hidden>{fmt(from) || "—"}</b>
        </label>
        <label className="f">
          <span className="lab">{it ? "Partenza" : "Check-out"}</span>
          <input
            type="date"
            onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
            value={to}
            min={from ? addDays(from, 1) : undefined}
            onChange={(e) => {
              setTo(e.target.value);
              setSent(false);
            }}
            required
          />
          <b aria-hidden>{fmt(to) || "—"}</b>
        </label>
        <div className="f o">
          <span className="lab">{it ? "Ospiti" : "Guests"}</span>
          <div className="ospiti">
            <label>
              <span className="sr">{it ? "Adulti" : "Adults"}</span>
              <select value={adults} onChange={(e) => { setAdults(+e.target.value); setSent(false); }}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} {it ? (n === 1 ? "adulto" : "adulti") : n === 1 ? "adult" : "adults"}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr">{it ? "Bambini" : "Children"}</span>
              <select value={kids} onChange={(e) => { setKids(+e.target.value); setSent(false); }}>
                {[0, 1, 2, 3].map((n) => (
                  <option key={n} value={n}>{n} {it ? (n === 1 ? "bambino" : "bambini") : n === 1 ? "child" : "children"}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <button type="submit" disabled={!ok}>
          {it ? "Verifica disponibilità" : "Check availability"}
        </button>
      </form>
      {sent ? (
        <p className="esito" role="status">
          {it
            ? `${nights} ${nights === 1 ? "notte" : "notti"}, ${adults + kids} ${adults + kids === 1 ? "ospite" : "ospiti"}. Questa è un'anteprima: nel sito vero qui si aprono le camere libere e i prezzi dell'hotel per queste date.`
            : `${nights} ${nights === 1 ? "night" : "nights"}, ${adults + kids} ${adults + kids === 1 ? "guest" : "guests"}. This is a preview: on the real site this opens the hotel's free rooms and rates for these dates.`}
        </p>
      ) : (
        <p className="diretto">{it ? "Prenoti direttamente con l'hotel, senza intermediari." : "Book directly with the hotel, no middlemen."}</p>
      )}
    </div>
  );
}
