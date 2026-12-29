// Data awal fiktif (Noval)
const nama = ['Raka', 'Lina', 'Bayu', 'Dina', 'Fikri', 'Hana', 'Ilham', 'Mira', 'Reza', 'Sari'];
let anggota = nama.map((n, i) => ({ id: i + 1, nama: `${n} Contoh`, divisi: ['Pendidikan', 'Humas', 'Minat Bakat'][i % 3], status: i % 5 === 4 ? 'Menunggu' : i === 3 ? 'Alumni' : 'Aktif' }));
const $ = (s) => document.querySelector(s);
const buat = (tag, teks, kelas = '') => Object.assign(document.createElement(tag), { textContent: teks, className: kelas });
const toast = (teks) => { $('#pesan').textContent = teks; bootstrap.Toast.getOrCreateInstance($('#toast')).show(); };
// Ringkasan (Syihab)
if ($('#antre')) {
  const hitung = (s) => anggota.filter((a) => a.status === s).length;
  $('#s-total').textContent = anggota.length;
  $('#s-aktif').textContent = hitung('Aktif');
  $('#s-tunggu').textContent = hitung('Menunggu');
  anggota.filter((a) => a.status === 'Menunggu').forEach((a) => $('#antre').append(buat('li', `${a.nama}, ${a.divisi}`, 'list-group-item')));
}
// Laporan (Salwa)
if ($('#rekap')) {
  const rekap = () => {
    const hasil = [...new Set(anggota.map((a) => a.divisi))].map((d) => {
      const isi = anggota.filter((a) => a.divisi === d);
      return { d, jumlah: isi.length, aktif: isi.filter((a) => a.status === 'Aktif').length };
    });
    hasil.sort((x, y) => ($('#urut').value === 'jumlah' ? y.jumlah - x.jumlah : x.d.localeCompare(y.d)));
    $('#rekap').replaceChildren(...hasil.map((h) => {
      const tr = document.createElement('tr');
      tr.append(buat('td', h.d), buat('td', h.jumlah), buat('td', h.aktif));
      return tr;
    }));
  };
  rekap();
  $('#urut').addEventListener('change', rekap);
  $('#t-semua').textContent = anggota.length;
  $('#t-aktif').textContent = anggota.filter((a) => a.status === 'Aktif').length;
}
// Data anggota (Aura)
if ($('#baris')) {
  const warna = { Aktif: 'success', Menunggu: 'warning', Alumni: 'secondary' };
  const tampil = () => {
    const kata = $('#cari').value.trim().toLowerCase();
    const status = $('#filter').value;
    const hasil = anggota.filter((a) => a.nama.toLowerCase().includes(kata) && (!status || a.status === status));
    $('#baris').replaceChildren(...hasil.map((a) => {
      const tr = document.createElement('tr');
      const s = document.createElement('td');
      s.append(buat('span', a.status, `badge text-bg-${warna[a.status]}`));
      const aksi = document.createElement('td');
      const hapus = buat('button', 'Hapus', 'btn btn-sm btn-outline-danger');
      hapus.type = 'button';
      Object.assign(hapus.dataset, { bsToggle: 'modal', bsTarget: '#hapus', id: a.id });
      aksi.append(hapus);
      tr.append(buat('td', a.nama), buat('td', a.divisi), s, aksi);
      return tr;
    }));
    $('#jumlah').textContent = `${hasil.length} hasil`;
  };
  $('#cari').addEventListener('input', tampil);
  $('#filter').addEventListener('change', tampil);
  tampil();
  $('#form-tambah').addEventListener('submit', (e) => {
    e.preventDefault();
    const baru = { id: Date.now(), nama: $('#nama').value.trim(), divisi: $('#divisi').value, status: 'Menunggu' };
    let galat = baru.nama ? '' : 'Nama wajib diisi.';
    if (anggota.some((a) => a.nama.toLowerCase() === baru.nama.toLowerCase())) galat = 'Data ganda: nama sudah terdaftar.';
    $('#galat').textContent = galat;
    $('#galat').classList.toggle('d-none', !galat);
    if (galat) return;
    anggota.push(baru);
    e.target.reset();
    tampil();
    bootstrap.Modal.getInstance($('#tambah')).hide();
    toast('Anggota ditambahkan.');
  });
  let idHapus = null;
  $('#hapus').addEventListener('show.bs.modal', (e) => {
    idHapus = Number(e.relatedTarget.dataset.id);
    $('#teks-hapus').textContent = `Hapus ${anggota.find((a) => a.id === idHapus).nama}?`;
  });
  $('#ya').addEventListener('click', () => {
    anggota = anggota.filter((a) => a.id !== idHapus);
    tampil();
    bootstrap.Modal.getInstance($('#hapus')).hide();
    toast('Anggota dihapus.');
  });
  $('#hapus').addEventListener('hidden.bs.modal', () => $('#buka').focus());
}
// Nama admin (Noval)
const simpanan = () => { try { return localStorage.getItem('admin'); } catch { return null; } };
if (simpanan()) $('#akun').textContent = simpanan();
if ($('#atur')) $('#atur').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = $('#admin').value.trim();
  if (!n) return;
  try { localStorage.setItem('admin', n); } catch { /* penyimpanan diblokir */ }
  $('#akun').textContent = n;
  toast('Pengaturan disimpan.');
});
