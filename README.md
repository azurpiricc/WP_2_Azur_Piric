# Web programiranje – Projekat 2

**Personal Life Dashboard | IPI Akademija Tuzla**

Radna demonstracijska verzija nadogradnje Projekta 1. Postojeća HTML stranica i Student Fun Zone zadržani su u `public/portal`, dok su nova prijava, dashboard, trackeri, igre i statistika implementirani u Angularu. Kod je pripremljen uz pomoć AI alata i potrebno ga je pregledati, samostalno testirati i uskladiti s pravilima predmeta prije predaje.

## 1. Pokretanje

Potrebni su Node.js 22.12 ili noviji iz serije 22 LTS (ili druga verzija kompatibilna s Angularom 20.3), npm i Visual Studio Code.

1. Raspakuj ZIP i otvori folder koji sadrži `package.json` u VS Codeu.
2. Otvori Terminal > New Terminal i izvrši:

   ```sh
   npm install
   npm start
   ```

3. Preglednik otvara `http://localhost:4200/`, koji vodi na IPI portal. Iz menija izaberi **Login/Register**.
4. Za lokalnu demonstraciju izaberi **Otvori lokalni demo u novom tabu**. To nije Firebase korisnički račun: demo zapisuje podatke u localStorage pod odvojenim ključevima.
5. Nakon konfiguracije Firebasea registruj testni račun e-mailom i lozinkom, odaberi temu i provjeri prijavu. Dashboard se otvara u novom tabu. Ako preglednik blokira novi tab, koristi link nakon uspješne prijave.
6. Za provjeru kompilacije izvrši `npm run build`. Rezultat produkcijskog builda je u `dist/ipi/browser`.

Live Server nije dovoljan za Angular; koristi `npm start`. Paketi nisu priloženi; `npm install` ih preuzima preko interneta. Nije urađen uspješan npm build u okruženju izrade zbog nedostupnog npm registra.

## 2. Firebase (obavezno za stvarni korisnički račun)

1. Otvori https://console.firebase.google.com/ i kreiraj vlastiti projekat.
2. U Project settings > Your apps dodaj Web app (`</>`). Kopiraj javnu vrijednost objekta `firebaseConfig` u `src/app/firebase-config.ts`.
3. U Authentication > Sign-in method uključi Email/Password. Provjeri da je `localhost` dopušten domen ako bude potrebno.
4. U Firestore Database kreiraj Cloud Firestore bazu (production mode). U kartici Rules zalijepi sadržaj `firestore.rules` i objavi pravila. Pravila omogućavaju pristup samo vlasniku dokumenta, na osnovu Firebase UID-a.
5. Ne koristi test mode s javnim pristupom i ne stavljaj privatni servisni ključ u repozitorij. Javni Firebase Web config nije servisni ključ; sigurnost zavisi od Authentication i Rules.
6. Ponovo pokreni `npm start` ako treba. Registruj dva testna korisnika, unesi podatke u prvom i provjeri da drugi nema pristup njima. Odjavi se, ponovo prijavi i provjeri da su podaci vraćeni.

Firebase Auth čuva korisničke račune, a Firestore čuva profil (`users/{uid}`) te podatke svakog modula (`users/{uid}/modules/{moduleId}`). Podaci se učitavaju pri otvaranju dashboarda i zapisuju pri izmjenama. Nema automatskog usklađivanja istovremenih izmjena na više tabova; osvježi tab za učitavanje zadnje sačuvane verzije. Poruke o grešci pri spremanju prikazuju se na dashboardu. Demo način koristi samo lokalne podatke i ne dokazuje da Firebase radi.

Službene upute: https://firebase.google.com/docs/web/setup i https://firebase.google.com/docs/firestore/quickstart

## 3. Funkcionalnosti

- Login/Register: ime, e-mail, lozinka (najmanje 6 znakova) i izbor teme pri registraciji; Firebase Authentication.
- Teme: plava, zelena i tamna, definisane pomoću CSS varijabli; odabrana tema je dio profila i učitava se pri prijavi.
- Dashboard: klik na karticu uključuje/isključuje modul. Odabir se čuva za korisnika. Isključivanje kartice ne briše podatke.
- Habit tracker: unos i označavanje navike kao izvršene.
- Sleep tracker: broj sati sna po datumu.
- Study planner: predmet, planirani/evidentirani sati i status izvršenja. Za statistiku upisuj stvarno vrijeme učenja.
- Yoga / fitness planner: aktivnost, trajanje u minutama i status.
- Task / project planner: obaveze i izvršenje.
- Meal planner: plan obroka po datumima.
- Mood tracker: ocjena 1–10 i napomena.
- Calendar tracker: unos događaja i prikaz sortiran po datumima.
- Finance mini-tracker: pozitivni prihodi i negativni troškovi u KM; prikaz bilansa.
- Gratitude journal i Daily reflection: tekstualni dnevnički zapisi.
- Water intake: broj čaša vode.
- Student Fun Zone: Bingo (5×5), Kviz (5 pitanja), Whiteboard (Canvas API, gumica, undo i PNG), Vision/Visual Board (bilješke, boje, uređivanje i drag-and-drop), Kanban (tri statusa, izmjene i povlačenje kartica). Svaka funkcionalnost je Angular komponenta.
- Statistika: Chart.js bar chart za san, line chart za učenje i pie chart za izvršene/neizvršene planirane zapise. Filter po datumima, prikaz posljednjih 7 ili 30 dana i poređenje perioda. Grafikoni prikazuju najviše prvih 366 dana izabranog raspona. Dani bez unosa imaju nulu u grafikonu; prosjek sna računa se samo za evidentirane dane.
- Preporuke: if-uslovi na današnjim unosima (san, učenje, raspoloženje, voda); nisu stvarni AI niti medicinski savjeti.
- Dodatno: izvoz trenutnog prikaza dashboarda pomoću `window.print()` i CSS-a za štampu. Opcionalni podsjetnici i vanjski AI API nisu implementirani.

## 4. Arhitektura

| Datoteka | Uloga |
|---|---|
| `public/portal/` | HTML/CSS/JS iz Projekta 1, s Login/Register linkom |
| `src/main.ts` | Pokretanje Angular aplikacije |
| `src/app/app.component.ts` | Prijava, navigacija, odabir modula i teme |
| `src/app/models.ts` | Definicije modula, tipovi i datumi |
| `src/app/workspace.service.ts` | Firebase Auth, Firestore, lokalni demo, stanje |
| `src/app/trackers.ts` | Dvanaest zasebnih standalone Angular komponenti sa zajedničkim predloškom |
| `src/app/fun.ts` | Pet zasebnih Angular komponenti Student Fun Zone |
| `src/app/stats.component.ts` | Chart.js, filteri i preporuke |
| `src/styles.css` | Tri teme, responzivnost i print CSS |
| `firestore.rules` | Pravila pristupa korisničkim podacima |

Angular Forms (`ngModel`) povezuje inpute i TypeScript, `@for` prikazuje nizove podataka, a `@if` uslovno prikazuje sadržaj. `NgComponentOutlet` dinamički učitava odabranu komponentu. Angular servis koristi signale za dijeljenje stanja. Whiteboard ima ograničenje broja tačaka/poteza radi veličine dokumenata u Firestoreu. Dugotrajna upotreba s vrlo velikim brojem zapisa zahtijevala bi paginaciju i drugačiji model podataka.

## 5. Testiranje, GitHub i predaja

Pogledaj `PROVJERA.md`. Testove označi tek kada ih stvarno izvršiš. PDF izvještaj dopuni vlastitim screenshotovima, stvarnim rezultatima testiranja i linkom. Projekat 2 nosi 30 bodova, rok naveden u dostavljenom PDF-u (07.01.2026.) je prošao; potvrdi aktuelni rok i pravila pomoći s profesoricom.

Koristi postojeći repozitorij s vježbama ili zaseban repozitorij Projekta 2 uz očuvanje stvarne historije. Ne postavljaj ZIP ili `node_modules`. Prvi commit predstavlja stvarnu početnu verziju, a svaku stvarnu doradu (konfiguracija Firebase, izmjene tema, popravke nakon testiranja, dokumentacija) spremi u zaseban commit. Ne izmišljaj raniju historiju. Dodijeli pristup profesorima prema projektnom zadatku. Pošalji PDF izvještaj od 3–5 stranica i GitHub link sa subjectom `WP_2_ime_prezime`.
