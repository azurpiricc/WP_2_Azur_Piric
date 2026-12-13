const meni = document.getElementById('meni');
const podmeni = document.getElementById('fun-menu');
function zatvoriMeni() {
    podmeni.hidden = true;
    meni.setAttribute('aria-expanded', 'false');
}
meni.addEventListener('click', function () {
    podmeni.hidden = !podmeni.hidden;
    meni.setAttribute('aria-expanded', String(!podmeni.hidden));
});
document.querySelectorAll('.navigacija a').forEach(function (link) {
    link.addEventListener('click', function () {
        document.querySelectorAll('.navigacija a').forEach(a => a.classList.remove('aktivno'));
        link.classList.add('aktivno');
        zatvoriMeni();
    });
});
document.addEventListener('click', function (e) { if (!e.target.closest('.podmeni')) zatvoriMeni(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zatvoriMeni(); });
