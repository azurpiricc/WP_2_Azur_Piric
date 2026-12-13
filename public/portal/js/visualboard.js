let biljeske = ucitaj('ipi-visual', []);
const tabla = document.getElementById('visual');
function prikazi() {
    tabla.innerHTML = '';
    biljeske.forEach(function(b,i) {
        const div = document.createElement('div'); div.className='biljeska'; div.style.backgroundColor=b.boja; div.draggable=true;
        const p = document.createElement('p'); p.textContent=b.tekst; div.appendChild(p);
        const obrisi = document.createElement('button'); obrisi.textContent='Obriši'; obrisi.className='malo bez-stampe'; obrisi.onclick=() => { biljeske.splice(i,1); osvjezi(); };
        const uredi = document.createElement('button'); uredi.textContent='Uredi'; uredi.className='malo svijetlo bez-stampe'; uredi.onclick=() => { const novi = prompt('Uredi bilješku:',b.tekst); if (novi && novi.trim()) { b.tekst=novi.trim().slice(0,300); osvjezi(); } };
        div.append(uredi,' ',obrisi);
        div.ondragstart = e => e.dataTransfer.setData('text/plain',String(i));
        div.ondragover = e => { e.preventDefault(); div.classList.add('drag-over'); };
        div.ondragleave = () => div.classList.remove('drag-over');
        div.ondrop = e => { e.preventDefault(); const od=Number(e.dataTransfer.getData('text/plain')); if (Number.isInteger(od) && od>=0 && od<biljeske.length && od!==i) { const b=biljeske.splice(od,1)[0]; biljeske.splice(i,0,b); } osvjezi(); };
        tabla.appendChild(div);
    });
}
function osvjezi() { sacuvaj('ipi-visual',biljeske); prikazi(); }
document.getElementById('nova-biljeska').onsubmit = function(e) {
    e.preventDefault(); const input = document.getElementById('tekst'); if (!input.value.trim()) return;
    biljeske.push({tekst:input.value.trim(),boja:document.getElementById('boja').value}); input.value=''; osvjezi();
};
prikazi();
postaviIzvoz('Visual Board', () => biljeske.length ? biljeske.map((b,i) => (i+1)+'. '+b.tekst).join('\n') : 'Nema bilješki.');
