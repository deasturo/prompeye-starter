// Data dummy P8 mengikuti 7 kolom Bagian 06 prd-v1.0.md.
// Nanti di P9 hanya sumber datanya yang diganti ke Supabase, bukan seluruh layar.
export const prompts = [
  {
    id: 1,
    judul: 'Balasan komplain pelanggan',
    deskripsi: 'Membalas keluhan dengan nada sopan dan solutif.',
    isi_prompt:
      'Kamu adalah customer service toko online.\nBalas keluhan pelanggan di bawah dengan nada sopan.\nAkui masalahnya, minta maaf, lalu tawarkan solusi.',
    label_tugas: 'Menulis pesan',
    alat_ai: 'Claude',
    contoh_hasil:
      'Halo Kak, mohon maaf atas keterlambatannya. Pesanan Kakak kami cek hari ini.',
    waktu_dibuat: '17 Des 2026',
  },
  {
    id: 2,
    judul: 'Ide konten Instagram',
    deskripsi: 'Mencari 10 ide unggahan untuk usaha kuliner.',
    isi_prompt:
      'Buatkan 10 ide konten Instagram untuk usaha kuliner rumahan.\nSertakan hook singkat dan ajakan bertindak di tiap ide.',
    label_tugas: 'Mencari ide',
    alat_ai: 'ChatGPT',
    contoh_hasil:
      '1. Di balik dapur pagi hari — tunjukkan proses masak bahan segar.',
    waktu_dibuat: '15 Des 2026',
  },
  {
    id: 3,
    judul: 'Ringkasan notulen rapat',
    deskripsi: 'Merangkum catatan rapat menjadi poin tindakan.',
    isi_prompt:
      'Rangkum catatan rapat berikut menjadi keputusan utama dan daftar tugas.\nTulis nama penanggung jawab dan tenggat untuk tiap tugas.',
    label_tugas: 'Merangkum',
    alat_ai: 'Gemini',
    contoh_hasil:
      'Keputusan: rilis MVP Jumat. Tugas: Budi cek form, Sari cek tombol salin.',
    waktu_dibuat: '12 Des 2026',
  },
];
