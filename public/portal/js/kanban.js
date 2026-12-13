const statusi = ['Za uraditi','U toku','Završeno'];
let zadaci = ucitaj('ipi-kanban', []);
let uredjivanje = -1;
const prozor = document.getElementById('zadatak-prozor');
const forma = document.getElementById('zadatak-forma');
const kolone = document.querySelectorAll('.kolona');
function prikazi() {
    kolone.forEach(k => k.querySelector('div').innerHTML='');
    zadaci.forEach(function(z,i) {
        const div = document.createElement('div'); div.className='kartica'; div.draggable=true;
        const naslov = document.createElement('strong'); naslov.textContent=z.naziv;
        const opis = document.createElement('p'); opis.textContent=z.opis; div.append(naslov,opis);
        const select = document.createElement('select'); select.className='bez-stampe'; select.setAttribute('aria-label','Status zadatka '+z.naziv);
        statusi.forEach((s,j) => { const op=document.createElement('option'); op.value=j; op.textContent=s; select.appendChild(op); });
        select.value=z.status; select.onchange=() => { z.status=Number(select.value); osvjezi(); };
        const uredi = document.createElement('button'); uredi.className='malo svijetlo bez-stampe'; uredi.textContent='Uredi'; uredi.onclick=() => otvori(i);
        const obrisi = document.createElement('button'); obrisi.className='malo bez-stampe'; obrisi.textContent='Obriši'; obrisi.onclick=() => { zadaci.splice(i,1); osvjezi(); };
        div.append(select,uredi,' ',obrisi);
        div.ondragstart=e => e.dataTransfer.setData('text/plain',String(i));
        kolone[z.status].querySelector('div').appendChild(div);
    });
}
function osvjezi() { sacuvaj('ipi-kanban',zadaci); prikazi(); }
function otvori(i) {
    uredjivanje=i; forma.reset();
    forma.querySelector('h3').textContent = i===-1 ? 'Novi zadatak' : 'Uredi zadatak';
    if (i!==-1) { document.getElementById('naziv').value=zadaci[i].naziv; document.getElementById('opis').value=zadaci[i].opis; document.getElementById('status').value=zadaci[i].status; }
    prozor.showModal();
}
document.getElementById('dodaj').onclick=() => otvori(-1);
document.getElementById('otkazi').onclick=() => prozor.close();
forma.onsubmit=function(e) {
    e.preventDefault(); const naziv=document.getElementById('naziv').value.trim(); if (!naziv) return;
    const z={naziv:naziv,opis:document.getElementById('opis').value.trim(),status:Number(document.getElementById('status').value)};
    if (uredjivanje===-1) zadaci.push(z); else zadaci[uredjivanje]=z;
    prozor.close(); osvjezi();
};
kolone.forEach(function(k) {
    k.ondragover=e => { e.preventDefault(); k.classList.add('drag-over'); };
    k.ondragleave=e => { if (!k.contains(e.relatedTarget)) k.classList.remove('drag-over'); };
    k.ondrop=e => { e.preventDefault(); k.classList.remove('drag-over'); const podatak=e.dataTransfer.getData('text/plain'); const i=Number(podatak); if (podatak!=='' && zadaci[i]) { zadaci[i].status=Number(k.dataset.status); osvjezi(); } };
});
prikazi();
postaviIzvoz('Kanban Board', () => statusi.map((s,i) => s.toUpperCase()+'\n'+(zadaci.filter(z=>z.status===i).map(z=>'- '+z.naziv+' — '+z.opis).join('\n') || 'Nema zadataka')).join('\n\n'));
