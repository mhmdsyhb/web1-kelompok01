// Validasi formulir (Aura)
const daftar = document.querySelector('#daftar');
if (daftar) daftar.addEventListener('submit', (e) => {
  e.preventDefault();
  let salah = null;
  daftar.querySelectorAll('input').forEach((i) => {
    const sah = i.value.trim() !== '' && i.checkValidity();
    document.querySelector('#e-' + i.id).textContent = sah ? '' : `${i.labels[0].textContent} belum benar.`;
    i.setAttribute('aria-invalid', String(!sah));
    if (!sah && !salah) salah = i;
  });
  document.querySelector('#hasil').textContent = salah ? '' : 'Pendaftaran tercatat (demo).';
  if (salah) salah.focus(); else daftar.reset();
});
// Filter galeri (Noval)
const tombolFilter = document.querySelectorAll('[data-filter]');
tombolFilter.forEach((t) => t.addEventListener('click', () => {
  tombolFilter.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
  document.querySelectorAll('[data-jenis]').forEach((k) => {
    k.hidden = t.dataset.filter !== 'semua' && k.dataset.jenis !== t.dataset.filter;
  });
}));
// Menu ponsel (Syihab)
const tombolMenu = document.querySelector('#menu-tombol');
tombolMenu.addEventListener('click', () => {
  const buka = document.querySelector('#menu').classList.toggle('buka');
  tombolMenu.setAttribute('aria-expanded', String(buka));
});
