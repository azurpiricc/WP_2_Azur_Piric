const platno = document.getElementById('platno');
const ctx = platno.getContext('2d');
let potezi = ucitaj('ipi-whiteboard', []);
let trenutni = null;
let gumica = false;
function nacrtaj() {
    ctx.fillStyle = 'white'; ctx.fillRect(0,0,platno.width,platno.height);
    for (const potez of potezi) {
        const tacke = potez.tacke;
        if (!tacke.length) continue;
        ctx.strokeStyle = potez.boja; ctx.fillStyle = potez.boja; ctx.lineWidth = potez.debljina; ctx.lineCap = 'round'; ctx.lineJoin='round';
        if (tacke.length === 1) { ctx.beginPath(); ctx.arc(tacke[0].x,tacke[0].y,potez.debljina/2,0,Math.PI*2); ctx.fill(); continue; }
        ctx.beginPath(); ctx.moveTo(tacke[0].x,tacke[0].y);
        for (let i=1;i<tacke.length;i++) ctx.lineTo(tacke[i].x,tacke[i].y);
        ctx.stroke();
    }
}
function tacka(e) { const r = platno.getBoundingClientRect(); return {x:(e.clientX-r.left)*platno.width/r.width,y:(e.clientY-r.top)*platno.height/r.height}; }
platno.addEventListener('pointerdown', function(e) {
    if (trenutni || e.button !== 0) return;
    platno.setPointerCapture(e.pointerId);
    trenutni = {boja:gumica ? '#ffffff' : document.getElementById('boja').value,debljina:Number(document.getElementById('debljina').value),tacke:[tacka(e)]};
    potezi.push(trenutni); nacrtaj();
});
platno.addEventListener('pointermove', function(e) { if (trenutni) { trenutni.tacke.push(tacka(e)); nacrtaj(); } });
function zavrsi() { if (trenutni) { trenutni=null; sacuvaj('ipi-whiteboard',potezi); } }
platno.addEventListener('pointerup',zavrsi); platno.addEventListener('pointercancel',zavrsi);
document.getElementById('gumica').onclick = function() { gumica=!gumica; this.textContent=gumica ? 'Vrati olovku' : 'Gumica'; };
document.getElementById('boja').oninput = function() { gumica=false; document.getElementById('gumica').textContent='Gumica'; };
document.getElementById('nazad').onclick = () => { potezi.pop(); nacrtaj(); sacuvaj('ipi-whiteboard',potezi); };
document.getElementById('obrisi').onclick = () => { if (confirm('Obrisati sve sa table?')) { potezi=[]; nacrtaj(); sacuvaj('ipi-whiteboard',potezi); } };
document.getElementById('slika').onclick = function() { const a = document.createElement('a'); a.download='whiteboard.png'; a.href=platno.toDataURL('image/png'); a.click(); };
nacrtaj();
postaviIzvoz('Interaktivni Whiteboard', () => 'Crtež sa Whiteboard table. Broj poteza: '+potezi.length+'.\nPNG ili PDF crteža treba ručno priložiti u e-mail.');
