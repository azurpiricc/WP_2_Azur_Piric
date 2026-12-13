// Funkcije koje koriste sve igre i table.
function ucitaj(kljuc, pocetno) {
    try { const vrijednost = localStorage.getItem(kljuc); return vrijednost ? JSON.parse(vrijednost) : pocetno; }
    catch (greska) { return pocetno; }
}
function sacuvaj(kljuc, vrijednost) {
    try { localStorage.setItem(kljuc, JSON.stringify(vrijednost)); }
    catch (greska) { console.warn('Lokalno spremanje nije dostupno.', greska); }
}
function postaviIzvoz(naslov, sadrzaj) {
    const zona = document.createElement('div');
    zona.className = 'izvoz';
    zona.innerHTML = '<button type="button" id="pdf">Snimi kao PDF</button> <button type="button" id="mail" class="svijetlo">Pošalji mailom</button><dialog id="mail-prozor"><form id="mail-forma"><h3>Pošalji mailom</h3><label for="primatelj">E-mail adresa primatelja</label><input id="primatelj" type="email" required placeholder="ime@primjer.ba"><div class="alati"><button type="submit">Pošalji</button><button type="button" id="ponisti" class="svijetlo">Poništi</button></div></form></dialog>';
    document.querySelector('article').appendChild(zona);
    document.getElementById('pdf').onclick = () => window.print();
    const prozor = document.getElementById('mail-prozor');
    document.getElementById('mail').onclick = () => prozor.showModal();
    document.getElementById('ponisti').onclick = () => prozor.close();
    document.getElementById('mail-forma').onsubmit = function(e) {
        e.preventDefault();
        const adresa = document.getElementById('primatelj').value.trim();
        const link = 'mailto:' + encodeURIComponent(adresa).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(naslov) + '&body=' + encodeURIComponent(sadrzaj());
        prozor.close();
        window.location.href = link;
    };
}
