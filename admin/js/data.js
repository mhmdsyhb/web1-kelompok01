// Data awal fiktif (Noval)
const nama = ['Raka', 'Lina', 'Bayu', 'Dina', 'Fikri', 'Hana', 'Ilham', 'Mira', 'Reza', 'Sari'];
let anggota = nama.map((n, i) => ({ id: i + 1, nama: `${n} Contoh`, divisi: ['Pendidikan', 'Humas', 'Minat Bakat'][i % 3], status: i % 5 === 4 ? 'Menunggu' : i === 3 ? 'Alumni' : 'Aktif' }));
const $ = (s) => document.querySelector(s);
const buat = (tag, teks, kelas = '') => Object.assign(document.createElement(tag), { textContent: teks, className: kelas });
const toast = (teks) => { $('#pesan').textContent = teks; bootstrap.Toast.getOrCreateInstance($('#toast')).show(); };
