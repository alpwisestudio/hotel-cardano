"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { Booking } from "./booking";
import { size } from "./img-sizes";
import { LangToggle, useLang } from "./lang";

// Una notte al Cardano: le sezioni seguono gli orari veri dell'hotel, dalla sera al mattino.
// Testi e foto vengono dal loro sito e dalle recensioni pubbliche (con nome e fonte).

const TEL = "tel:+390331261011";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Hotel+Cardano+Malpensa+Via+al+Campo+10+Cardano+al+Campo";
const FB = "https://www.facebook.com/cardanohotelmalpensa/";
const TRIP = "https://www.tripadvisor.it/Search?q=Hotel%20Cardano%20Malpensa";

const v = (i: number) => ({ "--i": i }) as CSSProperties;

// Il nome lungo la curva, una lettera per tspan: si accendono una dopo l'altra come un'insegna.
const Nome = () => (
  <>
    {[..."Hotel Cardano"].map((c, i) => (
      <tspan key={i} style={v(i)}>{c === " " ? "\u00a0" : c}</tspan>
    ))}
  </>
);

// In inglese le citazioni sono tradotte e lo diciamo; l'originale resta sotto, in piccolo.
function Citazione({ it, orig, en, chi }: { it: boolean; orig: string; en: string; chi: string }) {
  return it ? (
    <>
      <q lang="it">{orig}</q>
      <cite>{chi}</cite>
    </>
  ) : (
    <>
      <q>{en}</q>
      <cite>{chi}, translated from Italian</cite>
      <p className="orig" lang="it">{orig}</p>
    </>
  );
}

function Foto({ src, alt, className, sizes = "100vw", preload }: { src: string; alt: string; className?: string; sizes?: string; preload?: boolean }) {
  const [w, h] = size[src];
  return <Image src={`/img/${src}`} alt={alt} width={w} height={h} className={className} sizes={sizes} preload={preload} />;
}

export default function Home() {
  const it = useLang() === "it";
  const [camera, setCamera] = useState<number | null>(null);
  // Sul telefono la barra in basso sparisce mentre il modulo per prenotare è sullo schermo.
  const [moduloVisibile, setModuloVisibile] = useState(true);
  useEffect(() => {
    const el = document.getElementById("prenota");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setModuloVisibile(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Con #png nell'indirizzo (catture) la pagina è ferma e senza barra in basso.
  useEffect(() => {
    if (location.hash === "#png") document.documentElement.classList.add("png");
  }, []);
  const t = (i: string, e: string) => (it ? i : e);

  const orari: [string, string, string][] = [
    ["5:00", "Prima navetta per Malpensa", "First shuttle to Malpensa"],
    ["6:30", "Colazione a buffet, fino alle 10", "Buffet breakfast, until 10"],
    ["18:00", "Apre il lounge bar, fino alle 23:30", "The lounge bar opens, until 23:30"],
    ["23:30", "Ultima navetta dall'aeroporto", "Last shuttle from the airport"],
    [t("24 ore", "24 hours"), "Reception sempre aperta", "Reception always open"],
  ];

  const passi: [string, string, string, string][] = [
    ["Atterri a Malpensa", "Recuperi i bagagli e ci chiami", "You land at Malpensa", "Collect your bags and give us a call"],
    ["Chiami lo 0331 261011", "La navetta parte dall'hotel e ti viene a prendere", "Call +39 0331 261011", "The shuttle leaves the hotel and comes to pick you up"],
    ["Arrivi in hotel", "Anche di notte: la reception è aperta 24 ore su 24", "You reach the hotel", "Even at night: reception is open 24 hours a day"],
    ["Riparti", "La mattina la prima navetta parte alle 5:00", "You fly out", "In the morning the first shuttle leaves at 5:00"],
  ];

  const camere: [string, string, string, string, string, string, number][] = [
    ["doppia-deluxe.jpg", "108", "Doppia deluxe", "Deluxe double", "2 persone, rinnovata", "2 people, renovated", 2],
    ["doppia-superior.jpg", "128", "Doppia superior", "Superior double", "2 persone", "2 people", 2],
    ["doppia.jpg", "304", "Doppia", "Double", "2 persone", "2 people", 2],
    ["singola.jpg", "107", "Singola", "Single", "1 persona", "1 person", 1],
    ["tripla.jpg", "110", "Tripla", "Triple", "fino a 3 persone", "up to 3 people", 3],
    ["quadrupla.jpg", "111", "Quadrupla", "Quadruple", "fino a 4 persone", "up to 4 people", 4],
  ];

  const dotazioni: [string, string][] = [
    ["Finestre insonorizzate", "Soundproof windows"],
    ["Aria condizionata", "Air conditioning"],
    ["TV con canali satellitari", "Satellite TV"],
    ["Wi-Fi gratuito", "Free Wi-Fi"],
    ["Cassaforte", "Safe"],
    ["Mobili in rovere e mogano, lampade Artemide", "Oak and mahogany furniture, Artemide lamps"],
  ];

  const mosaico: [string, string, string, string, string][] = [
    ["lounge.jpg", "Lounge bar e ristorante", "Il bar dalle 18:00 alle 23:30", "Lounge bar and restaurant", "The bar is open 18:00 to 23:30"],
    ["colazione.jpg", "Colazione", "6:30–10:00", "Breakfast", "6:30–10:00"],
    ["hall.jpg", "Hall", "Wi-Fi gratuito", "Lobby", "Free Wi-Fi"],
    ["giardino.jpg", "Giardino", "con la piscina", "Garden", "with the pool"],
    ["garage.jpg", "Garage", "sotterraneo", "Garage", "underground"],
  ];

  const servizi: [string, string][] = [
    ["Garage videosorvegliato, anche per lunghi periodi", "CCTV garage, also for long stays"],
    ["Deposito bagagli", "Luggage storage"],
    ["Animali piccoli ammessi", "Small pets welcome"],
    ["Biciclette a noleggio", "Bike rental"],
    ["Lavanderia esterna", "Laundry (external service)"],
    ["Sveglia dalla reception", "Wake-up call from reception"],
  ];

  const recensioni: [string, string, string][] = [
    ["Quando ho chiamato per il servizio navetta dall'aeroporto di Malpensa, sono stati molto gentili al telefono.", "When I called about the shuttle from Malpensa airport, they were very kind on the phone.", t("piyo, su Google, novembre 2026", "piyo, on Google, November 2026")],
    ["Camera bella pulita ordinata, bagno nuovo elegante bello. Dormito bene, colazione varia dal dolce al salato apprezzata.", "Nice, clean, tidy room, with a new and elegant bathroom. Slept well, and the breakfast, from sweet to savoury, was appreciated.", t("Caramella, su Google, novembre 2026", "Caramella, on Google, November 2026")],
    ["Hotel molto comodo per chi parte in aereo la mattina presto o arriva molto tardi.", "A very convenient hotel if you fly out early in the morning or arrive very late.", t("Pi1974, su Tripadvisor", "Pi1974, on Tripadvisor")],
  ];


  const vie: [string, string, string, string][] = [
    ["Da Malpensa", "Con la navetta dell'hotel, dalle 5:00 alle 23:30: chiami lo 0331 261011", "From Malpensa", "With the hotel shuttle, from 5:00 to 23:30: call +39 0331 261011"],
    ["In auto", "Parcheggio gratuito davanti all'hotel e garage sotterraneo", "By car", "Free parking in front of the hotel and an underground garage"],
    ["Per Milano in treno", "Malpensa Express dall'aeroporto a Cadorna, ogni 30 minuti, circa 40 minuti di viaggio", "To Milan by train", "Malpensa Express from the airport to Cadorna, every 30 minutes, about 40 minutes"],
    ["Per Milano in autobus", "Dall'aeroporto alla Stazione Centrale, ogni 20 minuti, circa 30 minuti senza traffico", "To Milan by bus", "From the airport to Milano Centrale, every 20 minutes, about 30 minutes without traffic"],
  ];

  const faq: [string, string, string, string][] = [
    ["Posso lasciare la camera più tardi?", "Sì, puoi chiedere alla reception di restare fino alle 17:30, con un supplemento.", "Can I check out later?", "Yes, ask reception to stay until 17:30, for a supplement."],
    ["Fino a quando posso cancellare?", "Fino a 12 ore prima dell'arrivo. Dopo, o se non arrivi, si paga la prima notte. Per le prenotazioni prepagate le condizioni possono cambiare.", "How late can I cancel?", "Up to 12 hours before arrival. After that, or if you don't show up, the first night is charged. Prepaid bookings may have different terms."],
    ["Posso lasciare i bagagli?", "Sì, alla reception, prima del check-in e dopo il check-out.", "Can I leave my luggage?", "Yes, at reception, before check-in and after check-out."],
    ["Quali carte accettate?", "American Express, Visa, Mastercard, Diners Club e CartaSi.", "Which cards do you accept?", "American Express, Visa, Mastercard, Diners Club and CartaSi."],
    ["Si possono portare animali?", "Sì, gli animali piccoli sono i benvenuti.", "Are pets allowed?", "Yes, small pets are welcome."],
  ];

  const nav: [string, string, string][] = [
    ["#camere", "Camere", "Rooms"],
    ["#navetta", "Navetta", "Shuttle"],
    ["#servizi", "Servizi", "Services"],
    ["#arrivo", "Come arrivare", "Getting here"],
    ["#contatti", "Contatti", "Contact"],
  ];

  return (
    <>
      <header className="top">
        <div className="wrap">
          <a href="#" aria-label="Hotel Cardano">
            <Foto src="logo.png" alt="" className="logo" sizes="30px" />
          </a>
          <nav aria-label={t("Sezioni", "Sections")}>
            {nav.map(([h, i, e]) => (
              <a key={h} href={h}>{t(i, e)}</a>
            ))}
          </nav>
          <LangToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <Foto src="facciata-notte.jpg" alt={t("L'Hotel Cardano di notte, con i piani illuminati", "Hotel Cardano at night, with its floors lit up")} className="foto" preload />
          <svg className="arc pc" viewBox="0 0 1440 260" aria-hidden="true">
            <path id="curva" d="M 170 250 Q 720 -10 1270 250" fill="none" />
            <text fontSize="104"><textPath href="#curva" startOffset="50%" textAnchor="middle"><Nome /></textPath></text>
          </svg>
          <svg className="arc tel" viewBox="0 0 375 140" aria-hidden="true">
            <path id="curva-t" d="M 14 136 Q 187 -16 361 136" fill="none" />
            <text fontSize="44"><textPath href="#curva-t" startOffset="50%" textAnchor="middle"><Nome /></textPath></text>
          </svg>
          <div className="wrap">
            <h1 className="lead">
              <span className="sr">Hotel Cardano Malpensa. </span>
              {t(
                "Quattro stelle a Cardano al Campo, vicino a Malpensa. La reception resta aperta tutta la notte.",
                "A four-star hotel in Cardano al Campo, near Malpensa airport. Reception stays open all night."
              )}
            </h1>
            <Booking
              id="prenota"
              camera={camera === null ? null : { nome: t(camere[camera][2], camere[camera][3]), cap: camere[camera][6] }}
              onClear={() => setCamera(null)}
            />
          </div>
        </section>

        <section className="orari" aria-label={t("Gli orari dell'hotel", "Hotel hours")}>
          <ol className="wrap">
            {orari.map(([h, i, e]) => (
              <li key={i}>
                <div className="h">{h}</div>
                <p>{t(i, e)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="sez" id="navetta">
          <div className="wrap">
            <div className="testa">
              <h2>{t("La navetta per Malpensa", "The Malpensa shuttle")}</h2>
              <p>{t(
                "Ti veniamo a prendere al terminal e ti riportiamo noi quando riparti. Basta una telefonata alla reception.",
                "We pick you up at the terminal and take you back when you leave. Just call reception."
              )}</p>
            </div>
            <div className="nv">
              <ol className="passi">
                {passi.map(([bi, si, be, se]) => (
                  <li key={bi}>
                    <div><b>{t(bi, be)}</b><span>{t(si, se)}</span></div>
                  </li>
                ))}
              </ol>
              <div className="prezzo">
                <div className="n">5 €</div>
                <p>{t("a persona. Gratis per i minori di 18 anni.", "per person. Free for under-18s.")}</p>
                <dl>
                  <dt>{t("Orari", "Hours")}</dt><dd>{t("dalle 5:00 alle 23:30", "from 5:00 to 23:30")}</dd>
                  <dt>{t("Auto", "Car")}</dt><dd>{t("parcheggio gratuito davanti all'hotel", "free parking in front of the hotel")}</dd>
                  <dt>Garage</dt><dd>{t("sotterraneo, videosorvegliato, anche per lunghi periodi", "underground, CCTV, also for long stays")}</dd>
                </dl>
                <a className="btn-l" href={TEL}>{t("Chiama la reception", "Call reception")}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="sez camere" id="camere">
          <div className="wrap">
            <div className="testa">
              <h2>{t("Sessanta camere, sei tipi", "Sixty rooms, six types")}</h2>
              <p>{t(
                "Per una notte prima del volo o per una settimana di lavoro. Il numero sulla foto è quello della camera fotografata.",
                "For one night before your flight or a week of work. The number on each photo is the room it shows."
              )}</p>
            </div>
            <div className="cards">
              {camere.map(([src, n, ni, ne, pi, pe], k) => (
                <article className="card" key={n}>
                  <div className="ph">
                    <Foto src={src} alt={t(`Camera ${n}, ${ni.toLowerCase()}`, `Room ${n}, ${ne.toLowerCase()}`)} sizes="(min-width: 1000px) 33vw, (min-width: 700px) 50vw, 80vw" />
                    <span className="num" aria-hidden>{n}</span>
                  </div>
                  <div className="tx">
                    <h3>{t(ni, ne)}</h3>
                    <div className="meta">
                      <span>{t(pi, pe)}</span>
                      <a href="#prenota" onClick={() => setCamera(k)}>
                        {t("Verifica le date", "Check dates")}
                        <span className="sr"> {t(`per la ${ni.toLowerCase()}`, `for the ${ne.toLowerCase()}`)}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="dotazioni">
              {dotazioni.map(([i, e]) => <div key={i}>{t(i, e)}</div>)}
            </div>
          </div>
        </section>

        <section className="sez voce">
          <div className="wrap">
            <div className="ora" aria-hidden>3:10</div>
            <div>
              <Citazione
                it={it}
                orig="Arrivati alle 3.10 di notte in hotel siamo stati accolti immediatamente, check in velocissimo."
                en="We arrived at the hotel at 3:10 at night and were welcomed straight away, a very quick check-in."
                chi={t("Pi1974, su Tripadvisor", "Pi1974, on Tripadvisor")}
              />
              <p className="r">{t(
                "Se il volo fa tardi non devi avvisare nessuno: la reception è aperta 24 ore su 24.",
                "If your flight is late you don't need to warn anyone: reception is open 24 hours a day."
              )}</p>
            </div>
          </div>
        </section>

        <section className="sez inhotel" id="servizi">
          <div className="wrap">
            <div className="testa">
              <h2>{t("Tutto quello che serve, senza uscire", "Everything you need, without going out")}</h2>
              <p>{t(
                "Colazione dalle 6:30, lounge bar e ristorante la sera, la hall con il Wi-Fi e, d'estate, la piscina in giardino.",
                "Breakfast from 6:30, lounge bar and restaurant in the evening, a lobby with Wi-Fi and, in summer, the pool in the garden."
              )}</p>
            </div>
            <div className="mosaico">
              {mosaico.map(([src, bi, si, be, se], k) => (
                <figure key={src} className={k === 0 ? "big" : undefined}>
                  <Foto src={src} alt="" sizes={k === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 50vw"} />
                  <figcaption><b>{t(bi, be)}</b>{t(si, se)}</figcaption>
                </figure>
              ))}
            </div>
            <div className="servizi">
              {servizi.map(([i, e]) => <div key={i}>{t(i, e)}</div>)}
            </div>
          </div>
        </section>

        <div className="chiaro">
          <section className="sez giorno" id="piscina">
            <div className="wrap">
              <div className="testa">
                <h2>{t("D'estate, la piscina", "In summer, the pool")}</h2>
                <p>{t(
                  "Giardino privato, solarium e piscina all'aperto, liberi per tutti gli ospiti. Il Wi-Fi arriva anche lì.",
                  "Private garden, sun terrace and outdoor pool, free for all guests. The Wi-Fi reaches there too."
                )}</p>
              </div>
              <div className="estate">
                <Foto src="piscina-edificio.jpg" alt={t("La piscina con la facciata curva", "The pool and the curved façade")} className="a" sizes="(min-width: 900px) 60vw, 100vw" />
                <div className="side">
                  <Foto src="piscina-lettini.jpg" alt={t("I lettini a bordo piscina", "Sun loungers by the pool")} sizes="(min-width: 900px) 38vw, 100vw" />
                  <Foto src="facciata-c.jpg" alt={t("La facciata con la C del logo", "The façade with the logo's C")} sizes="(min-width: 900px) 38vw, 100vw" />
                </div>
              </div>
            </div>
          </section>

          <section className="sez recensioni">
            <div className="wrap rv">
              <div>
                <h2>{t("Cosa dicono gli ospiti", "What guests say")}</h2>
                <div className="voti">
                  <div><b>4,3</b><span>{t("su Google,", "on Google,")}<br />{t("1.226 recensioni", "1,226 reviews")}</span></div>
                  <div><b>4,3</b><span>{t("su Tripadvisor", "on Tripadvisor")}</span></div>
                </div>
              </div>
              <div className="lista-r">
                {recensioni.map(([q, en, c]) => (
                  <blockquote key={c}>
                    <Citazione it={it} orig={q} en={en} chi={c} />
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <section className="sez arrivo" id="arrivo">
            <div className="wrap">
              <div className="testa">
                <h2>{t("Come arrivare", "Getting here")}</h2>
                <p>{t(
                  "Via al Campo 10, Cardano al Campo. Dall'hotel si raggiungono Malpensa con la navetta e Milano con il treno o l'autobus dall'aeroporto.",
                  "Via al Campo 10, Cardano al Campo. From the hotel you reach Malpensa by shuttle, and Milan by train or bus from the airport."
                )}</p>
              </div>
              <div className="arr">
                <div className="mappa">
                  <Foto src="ingresso.jpg" alt={t("L'ingresso dell'Hotel Cardano in via al Campo", "The entrance of Hotel Cardano on Via al Campo")} sizes="(min-width: 900px) 55vw, 100vw" />
                  <div className="pin">
                    <b>Via al Campo 10</b>
                    <span>21010 Cardano al Campo (VA)</span>
                    <a href={MAPS} target="_blank" rel="noopener noreferrer">{t("Apri in Google Maps", "Open in Google Maps")}</a>
                  </div>
                </div>
                <ul className="vie">
                  {vie.map(([bi, si, be, se]) => (
                    <li key={bi}><b>{t(bi, be)}</b><span>{t(si, se)}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="sez faq">
            <div className="wrap">
              <h2>{t("Domande frequenti", "Common questions")}</h2>
              <div>
                {faq.map(([qi, ai, qe, ae], k) => (
                  <details key={qi} open={k === 0}>
                    <summary>{t(qi, qe)}</summary>
                    <p>{t(ai, ae)}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer id="contatti">
        <div className="wrap">
          <div className="f-top">
            <div>
              <p className="f-nome">Hotel Cardano<br />Malpensa</p>
              <p className="ind">Via al Campo 10, 21010 Cardano al Campo (VA)</p>
            </div>
            <div className="f-pren">
              <b>{t("Prenota sul sito", "Book on our website")}</b>
              <p>{t("La richiesta arriva direttamente alla reception", "Your request goes straight to reception")}</p>
              <a href="#prenota">{t("Verifica disponibilità", "Check availability")}</a>
            </div>
          </div>
          <div className="f-cols">
            <div>
              <h3>Hotel</h3>
              <ul>
                <li><a href="#camere">{t("Camere", "Rooms")}</a></li>
                <li><a href="#servizi">{t("Servizi", "Services")}</a></li>
                <li><a href="#piscina">{t("Piscina e giardino", "Pool and garden")}</a></li>
              </ul>
            </div>
            <div>
              <h3>{t("Il viaggio", "Your trip")}</h3>
              <ul>
                <li><a href="#navetta">{t("Navetta per Malpensa", "Malpensa shuttle")}</a></li>
                <li><a href="#navetta">{t("Parcheggio e garage", "Parking and garage")}</a></li>
                <li><a href="#arrivo">{t("Come arrivare", "Getting here")}</a></li>
              </ul>
            </div>
            <div>
              <h3>{t("Contatti", "Contact")}</h3>
              <ul>
                <li><a href={TEL}>{t("0331 261011", "+39 0331 261011")}</a></li>
                <li>Fax 0331 730829</li>
                <li><a href="mailto:info@cardanohotel.com">info@cardanohotel.com</a></li>
                <li>{t("Reception 24 ore su 24", "Reception open 24 hours")}</li>
              </ul>
            </div>
            <div>
              <h3>{t("Seguici", "Follow us")}</h3>
              <ul>
                <li><a href={FB} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                <li><a href={MAPS} target="_blank" rel="noopener noreferrer">{t("Recensioni su Google", "Reviews on Google")}</a></li>
                <li><a href={TRIP} target="_blank" rel="noopener noreferrer">{t("Recensioni su Tripadvisor", "Reviews on Tripadvisor")}</a></li>
              </ul>
            </div>
          </div>
          <div className="f-bottom">
            <span>Concordi S.r.l., P.IVA 07337080159</span>
            <LangToggle />
            <span>{t("Anteprima di Alpwise Studio", "Preview by Alpwise Studio")}</span>
          </div>
        </div>
      </footer>

      <div className={`sticky${moduloVisibile ? " via" : ""}`} inert={moduloVisibile}>
        <a className="c" href={TEL}>{t("Chiama la navetta", "Call the shuttle")}</a>
        <a className="p" href="#prenota">{t("Prenota", "Book")}</a>
      </div>
    </>
  );
}
