# Hotel Cardano Malpensa · sito (mock)

Anteprima del sito per l'Hotel Cardano Malpensa (Concordi S.r.l.), via al Campo 10, Cardano al Campo. È il concept D "Notturno" (`../03-design/template/d-notturno.html`).
Next.js 16 + Tailwind 4, in italiano e inglese. Online: https://hotel-cardano.vercel.app (repo alpwisestudio/hotel-cardano, solo questa cartella via `git subtree split`). `noindex`, con "Anteprima di Alpwise Studio" nel footer.

```bash
npm run dev -- --port 3120
```

## L'idea
La pagina è una notte al Cardano: si apre sulla facciata di sera, con il nome scritto lungo la curva del tetto, e scende verso l'alba e il giorno (la piscina), per tornare notte nel footer. Le sezioni seguono gli orari veri: 5:00 la prima navetta, 6:30 la colazione, 18:00 il bar, 23:30 l'ultima navetta, la reception aperta 24 ore su 24. Le camere portano il loro numero vero (108, 128, 304, 107, 110, 111), preso dai nomi dei file delle foto sul loro sito.

## Dove stanno le cose
- `app/page.tsx`: tutta la pagina, con i testi IT/EN uno accanto all'altro.
- `app/booking.tsx`: il modulo di prenotazione **finto** (arrivo, partenza, adulti, bambini). Non invia niente e mostra un messaggio di anteprima. Nel sito vero apre il loro motore BookingExpert (`be.bookingexpert.it/book/simple/step1?hotel=7805`) con le date scelte.
- `app/lang.tsx`: interruttore IT/EN. Senza una scelta salvata segue la lingua del telefono. Le recensioni restano in italiano, come sono state scritte.
- `app/img-sizes.ts`: le misure delle foto, per `next/image`.
- `public/img/`: foto vere, tutte dal loro sito (cardanohotel.com).

## Movimento
Un solo ingresso: all'apertura le lettere dell'insegna si accendono una alla volta, poi testo e modulo salgono di 8 px. Niente cicli, parallasse o bagliori. Con "riduci movimento" è tutto fermo; con `#png` nell'indirizzo la pagina è ferma e senza barra in basso, per le catture.

## Regole di stile (unslop e impeccable, 29/11/2026)
- Spaziatura sulla griglia da 4 px.
- Un solo accento, la luce dei piani (`--luce`): modulo per prenotare, barra in basso, targhette delle camere, bottone nel footer. Il resto è notte e giorno, senza gradienti di colore.
- Raggi: 4 targhette, 8 bottoni, 12 card e foto, 16 pannelli.
- Titoli e didascalie senza punto finale.
- Le cifre (orari, prezzo, voti, date, numeri delle camere) sono in Albert Sans: lo zero di Marcellus sembra una O.
- In inglese le recensioni sono tradotte, con "translated from Italian" e l'originale sotto.
- Scegliendo una camera ("Verifica le date") il modulo la ricorda e limita gli ospiti alla sua capienza; senza camera il massimo è 4.
- Sul telefono la barra Chiama la navetta | Prenota compare solo quando il modulo non è sullo schermo.

## Cosa non c'è, perché è in dubbio
- Gli orari di check-in e check-out: sul loro sito sono "10:00" tutti e due.
- I prezzi delle camere e la distanza in km da Malpensa.
- L'orario del ristorante: sul sito ce ne sono due diversi.

## Da confermare con l'hotel
- Cosa può fare chi atterra dopo l'ultima navetta delle 23:30 (taxi convenzionato? la reception organizza?). Oggi la pagina non lo dice.
- Letto e metri quadri di ogni tipo di camera: sul loro sito i sei tipi hanno lo stesso testo, quindi le schede distinguono solo capienza e "rinnovata".
- Quando apre la piscina.
- Il numero di recensioni su Tripadvisor (circa 950 secondo eDreams, da verificare).
- Una foto della facciata di notte più grande: quella del sito è 1200 px e sui desktop larghi si vede morbida.
- Il logo in alta risoluzione: quello del sito è 100 px.
- Gli orari di check-in e check-out e del ristorante.
- Se le camere con le tende rosse (doppia 304, singola 107) sono ancora così o sono state rinnovate.
- Il link alla pagina Tripadvisor (ora è una ricerca).
