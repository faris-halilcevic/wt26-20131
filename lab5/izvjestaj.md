# LV5 – HTTP protokol i Postman

## Zadatak 1 – snimanje zahtjeva za etf.unsa.ba

1. **HTTP metoda glavnog zahtjeva:** GET (preglednik traži dokument metodom GET; isto vrijedi za slike, CSS i JS).
2. **Vrijeme prvog odgovora:** `303.49 ms` (glavni dokument `etf.unsa.ba`, kartica *Timing*).
   **Vrijeme posljednjeg odgovora:** `10.63 s` / `10630 ms` (*Finish: 10.63 s* u donjoj statusnoj traci).
3. **Zahtjev za slikom** (`c25a3f4e5c2e904125f32a691b061303.png`):
   - **Veličina tijela odgovora:** `456 kB` (`455362` bajta prema `Content-Length`).
   - **Zaglavlja zahtjeva** (*Request headers*) i značenje:
     - `Accept`: `image/jxl,image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8` – tipovi sadržaja (formati slika) koje klijent prihvata.
     - `Accept-Encoding`: `gzip, deflate, br, zstd` – podržani algoritmi kompresije odgovora.
     - `Accept-Language`: `en-US,en;q=0.6` – preferirani jezik odgovora.
     - `Cache-Control`: `no-cache` – uputa da se resurs ne učitava iz keša bez provjere (zbog uključene opcije *Disable cache*).
     - `Cookie`: `GATSBY_LOCALE=bs` – kolačić kojim klijent šalje informaciju o odabranom jeziku stranice.
     - `Pragma`: `no-cache` – starije zaglavlje za onemogućavanje keširanja (kompatibilnost sa HTTP/1.0).
     - `Referer`: `https://etf.unsa.ba/` – URL stranice s koje je zahtjev za slikom potekao.
     - `User-Agent`: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36` – podaci o pregledniku i operativnom sistemu.
   - **Zaglavlja odgovora** (*Response headers*) i značenje:
     - `Accept-Ranges`: `bytes` – označava da server podržava parcijalno preuzimanje sadržaja u bajtovima.
     - `Cache-Control`: `no-store, no-cache, must-revalidate` – pravila keširanja resursa na klijentu.
     - `Content-Length`: `455362` – veličina tijela odgovora u bajtovima.
     - `Content-Type`: `image/png` – MIME tip poslanog resursa.
     - `Date`: `Mon, 07 Dec 2026 18:26:38 GMT` – tačno vrijeme kada je server generisao i poslao odgovor.
     - `ETag`: `"675021b5-6f2c2"` – jedinstveni identifikator verzije resursa za validaciju keša.
     - `Last-Modified`: `Wed, 04 Dec 2024 09:32:37 GMT` – datum i vrijeme kada je slika posljednji put izmijenjena na serveru.
     - `Server`: `nginx/1.24.0` – naziv i verzija web servera koji je obradio zahtjev.
4. **Zaglavlje s preglednikom:** `User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36`
5. **Ukupan broj zahtjeva:** `56 requests` (donja statusna traka: `15 / 56 requests`, `12.0 MB transferred`).

*(Napomena: U konačni dokument ili repozitorij priložite screenshotove pregleda Network taba i Headers taba za odabranu sliku.)*

## Zadatak 2 – Postman i The Movie DB

**Koraci**
1. Registracija na https://www.themoviedb.org → Settings → API → zatražen API ključ.
2. U dokumentaciji (Search → Movies) URL je:
   `GET https://api.themoviedb.org/3/search/movie`
   Parametri: `api_key` (obavezan), `query` (obavezan, `Inception`), opcionalno `language`, `page`.
3. U Postmanu: metoda GET, URL
   `https://api.themoviedb.org/3/search/movie?api_key={{api_key}}&query=Inception`
   pa *Send* (API ključ je pohranjen u varijablu okruženja `{{api_key}}` radi sigurnosti).

**Iz odgovora iščitano (Postman):**
- **Statusni kod:** `200 OK` (zahtjev uspješno obrađen)
- **Vrijeme:** `25 ms` (`24.78 ms` detaljno u *Response Time*)
- **Veličina:** `3.54 KB` (zaglavlja `644 B` + tijelo `2.91 KB`; nekomprimirano `6.95 KB`)
- **Tip sadržaja:** `application/json;charset=utf-8`
- **Zaglavlja** (*Headers*) i značenje:
  - `Content-Type`: `application/json;charset=utf-8` – format tijela odgovora (JSON s UTF-8 kodiranjem).
  - `Transfer-Encoding`: `chunked` – podaci se šalju u dijelovima (chunkovima) bez unaprijed definisanog `Content-Length`.
  - `Connection`: `keep-alive` – TCP veza ostaje otvorena za buduće zahtjeve.
  - `Date`: `Mon, 07 Dec 2026 19:12:14 GMT` – vrijeme slanja odgovora sa servera.
  - `Cache-Control`: `public, max-age=19713` – odgovor se može javno keširati u trajanju od 19713 sekundi.
  - `Content-Encoding`: `gzip` – tijelo odgovora je komprimirano gzip algoritmom radi bržeg prijenosa.
  - `Server`: `openresty` – web platforma/server baziran na Nginxu koji je poslužio odgovor.
  - `X-Gateway-Cache-Status`: `HIT` – odgovor je poslužen direktno iz keša API gatewaya.
  - `ETag`: `W/"0a35dfd5024b08e3279a1eadf118c791309056c1f7f8b3353601730..."` – slabi (*weak*) validator za provjeru izmjena resursa.
  - `Via`: `1.1 2a2b93f3a72b8b2770dc9832fac241ac.cloudfront.net (CloudFront)` – proxy posrednik (Amazon CloudFront CDN) kroz koji je odgovor prošao.
  - `X-Cache`: `Miss from cloudfront` – sadržaj nije bio u lokalnom CloudFront kešu nego je dohvaćen s izvornog servera.