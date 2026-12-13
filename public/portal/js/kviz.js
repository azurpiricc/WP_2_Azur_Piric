const pitanja = [
    { tekst:'Šta označava HTML?', odgovori:['HyperText Markup Language','High Transfer Machine Language','Home Text Markup Link'], tacno:0 },
    { tekst:'Koji jezik koristimo za stil stranice?', odgovori:['SQL','CSS','PHP'], tacno:1 },
    { tekst:'Koji element predstavlja link?', odgovori:['<p>','<img>','<a>'], tacno:2 },
    { tekst:'Koji element predstavlja red tabele?', odgovori:['<tr>','<td>','<table>'], tacno:0 },
    { tekst:'Koji jezik omogućava interaktivnost u pregledniku?', odgovori:['HTML','JavaScript','CSS'], tacno:1 }
];
const forma = document.getElementById('kviz');
pitanja.forEach(function(p,i) {
    const polje = document.createElement('fieldset'); polje.className = 'pitanje';
    const naslov = document.createElement('legend'); naslov.textContent = (i+1)+'. '+p.tekst; polje.appendChild(naslov);
    p.odgovori.forEach(function(odg,j) {
        const label = document.createElement('label'); const radio = document.createElement('input');
        radio.type='radio'; radio.name='p'+i; radio.value=j; label.append(radio, ' '+odg); polje.appendChild(label);
    });
    forma.appendChild(polje);
});
function odgovor(i) { const radio = forma.querySelector('input[name="p'+i+'"]:checked'); return radio ? Number(radio.value) : -1; }
function bodovi() { return pitanja.filter((p,i) => odgovor(i) === p.tacno).length; }
document.getElementById('provjeri').onclick = function() {
    document.getElementById('rezultat').textContent = 'Tačnih odgovora: '+bodovi()+' od '+pitanja.length;
    forma.querySelectorAll('fieldset').forEach((polje,i) => polje.style.background = odgovor(i) === pitanja[i].tacno ? '#e4f4e6' : '#fce9e9');
};
document.getElementById('reset').onclick = function() { forma.reset(); forma.querySelectorAll('fieldset').forEach(p => p.style.background=''); document.getElementById('rezultat').textContent=''; };
postaviIzvoz('Kviz', () => pitanja.map((p,i) => p.tekst+'\nOdgovor: '+(p.odgovori[odgovor(i)] || 'Nije odgovoreno')).join('\n\n')+'\nRezultat: '+bodovi()+'/'+pitanja.length);
