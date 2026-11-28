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
All'apertura le lettere dell'insegna si accendono una alla volta, la foto si assesta e il modulo si illumina. Scorrendo, gli orari si accendono uno dopo l'altro come i piani della facciata, le foto si scoprono dall'alto e il resto arriva in fila (`data-r` in `page.tsx`, stili in fondo a `globals.css`). Il ":" di 3:10 lampeggia come un orologio. Con "riduci movimento" è tutto fermo; con `#png` nell'indirizzo la pagina è ferma e completa, per le catture.

## Cosa non c'è, perché è in dubbio
- Gli orari di check-in e check-out: sul loro sito sono "10:00" tutti e due.
- I prezzi delle camere e la distanza in km da Malpensa.
- L'orario del ristorante: sul sito ce ne sono due diversi.

## Da confermare con l'hotel
- Il logo in alta risoluzione: quello del sito è 100 px.
- Gli orari di check-in e check-out e del ristorante.
- Se le camere con le tende rosse (doppia 304, singola 107) sono ancora così o sono state rinnovate.
- Il link alla pagina Tripadvisor (ora è una ricerca).
