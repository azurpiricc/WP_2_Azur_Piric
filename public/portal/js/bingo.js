const polja = ['Voli putovati','Ima kućnog ljubimca','Voli programiranje','Igra fudbal','Voli kafu','Svira instrument','Govori dva jezika','Voli čitati','Igra videoigre','Voli pizzu','Voli filmove','Trenira sport','SLOBODNO POLJE','Voli matematiku','Rano ustaje','Voli fotografiju','Ima brata ili sestru','Voli muziku','Voli kuhati','Voli prirodu','Rođen u oktobru','Voli šetati','Zna HTML','Voli more','Voli pjevati'];
let oznacena = ucitaj('ipi-bingo', [12]);
function prikazi() {
    const tabela = document.querySelector('#bingo tbody');
    tabela.innerHTML = '';
    for (let red = 0; red < 5; red++) {
        const tr = tabela.insertRow();
        for (let kolona = 0; kolona < 5; kolona++) {
            const i = red * 5 + kolona;
            const td = tr.insertCell();
            const dugme = document.createElement('button');
            dugme.textContent = polja[i];
            dugme.setAttribute('aria-pressed', String(oznacena.includes(i)));
            if (oznacena.includes(i)) td.classList.add('oznaceno');
            dugme.onclick = function() {
                if (i === 12) return;
                oznacena = oznacena.includes(i) ? oznacena.filter(x => x !== i) : oznacena.concat(i);
                sacuvaj('ipi-bingo', oznacena); prikazi();
            };
            td.appendChild(dugme);
        }
    }
    let linije = [[0,6,12,18,24],[4,8,12,16,20]];
    for (let i = 0; i < 5; i++) {
        linije.push([0,1,2,3,4].map(j => i*5+j));
        linije.push([0,1,2,3,4].map(j => j*5+i));
    }
    document.getElementById('rezultat').textContent = linije.some(l => l.every(i => oznacena.includes(i))) ? 'BINGO!' : 'Označeno polja: ' + oznacena.length + '/25';
}
document.getElementById('reset').onclick = () => { oznacena = [12]; sacuvaj('ipi-bingo', oznacena); prikazi(); };
prikazi();
postaviIzvoz('Bingo', () => polja.map((p,i) => (oznacena.includes(i) ? '[X] ' : '[ ] ') + p).join('\n'));
