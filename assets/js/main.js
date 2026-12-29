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
