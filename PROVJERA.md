# Kontrolna lista – Projekat 2

Ovo su koraci za stvarno testiranje, ne tvrdnje da su testovi uspješni.

- [ ] `npm install` završava bez greške i `npm run build` prolazi.
- [ ] `npm start` otvara portal. Login/Register vodi na Angular formu.
- [ ] Firebase konfiguracija i sigurnosna pravila su objavljeni.
- [ ] Registracija testnog računa radi. Pogrešna lozinka prijavljuje grešku. Prijava otvara novi tab.
- [ ] Učita se odabrana tema nakon odjave i ponovne prijave; sve tri teme rade.
- [ ] Klik na karticu dodaje i uklanja modul. Provjeri svih 12 trackera.
- [ ] Za svaki modul dodaj, izmijeni i obriši zapis; za planere označi izvršenje.
- [ ] Odjavi se i prijavi istim računom. Zapisi i tema ostaju.
- [ ] Drugi testni račun ne vidi podatke prvog. Firebase Rules odbijaju čitanje tuđeg UID-a.
- [ ] Bingo, Kviz, Whiteboard (crtanje, undo, PNG), Vision Board (bilješke, uređivanje, drag/drop), Kanban (tri kolone, drag/drop i select) rade u Angularu.
- [ ] Unesi san 5 sati, učenje 4 sata, vodu 3 čaše za današnji datum. Provjeri grafikone i preporuke.
- [ ] Unesi još jedan datum, promijeni filter i uporedi 7/30 dana. Završeni i nezavršeni zadaci prikazuju se u pie chartu.
- [ ] Snimi trenutni dashboard u PDF.
- [ ] U GitHubu su sve izvorne datoteke, README i stvarne izmjene u commitovima; profesori imaju pristup.

## Screenshotovi za izvještaj

1. Originalni IPI portal s novim Login/Register linkom.
2. Registracija ili prijava (bez vidljivih stvarnih lozinki).
3. Dashboard s uključenim karticama i primjerima unosa.
4. Angular Student Fun Zone, npr. Whiteboard i Kanban.
5. Statistika sa stvarnim primjerima unosa i grafikonima.
6. Firebase Firestore struktura s testnim podacima (ne prikazuj privatne informacije ili servisne ključeve).

## Za odbranu

Objasni razliku između HTML portala i Angular aplikacije, `ngModel`, komponentu, servis, signale, dinamičko učitavanje modula, Firebase Auth, UID, Firestore Rules, CSS varijable, Canvas, drag/drop, grafikone i if-uslove. Vježbaj izmjenu jednog trackera i pravila za preporuke svojim riječima. Pripremi i demonstriraj stvarne izmjene. Provjeri pravila predmeta o korištenju pomoći.
