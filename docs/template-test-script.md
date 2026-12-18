# Template Test Script

> Diisi sambil menguji, bukan setelah selesai. Satu baris = satu langkah yang bisa diulang orang lain.
> Kolom "Hasil nyata" tidak boleh dikosongkan; tulis apa yang benar-benar terjadi.

## Identitas pengujian

| Item | Isi |
| --- | --- |
| Aplikasi | [nama] |
| Tanggal | [dd/mm/yyyy] |
| Penguji | [nama] |
| Perangkat | [laptop / HP, model] |
| Browser | [Chrome / Firefox / Safari + versi] |
| Lebar layar | [375 px / 1280 px] |
| Akun uji | [akun A sudah punya data, akun B kosong] |

## Langkah uji

| # | Langkah | Hasil diharapkan | Hasil nyata | Status |
| --- | --- | --- | --- | --- |
| 1 | Buka alamat lokal di browser | Halaman masuk/utama tampil tanpa error di Console | | PASS / FAIL |
| 2 | Daftar akun baru, klik tautan verifikasi | Akun aktif, diarahkan ke layar utama | | PASS / FAIL |
| 3 | Login dengan akun A | Menu akun aktif tampil; daftar milik A dimuat (atau kondisi kosong jika belum ada data) | | PASS / FAIL |
| 4 | Tambah satu data lewat form dengan isian wajib lengkap | Data baru muncul di daftar | | PASS / FAIL |
| 5 | Kirim form dengan isian wajib kosong | Data tidak tersimpan; peringatan tampil pada isian kosong | | PASS / FAIL |
| 6 | Buka detail data, ubah isinya, lalu simpan | Perubahan tampil pada halaman detail | | PASS / FAIL |
| 7 | Tekan tombol aksi utama di detail (misal Salin) | Aksi berhasil (teks tersalin utuh) dan notifikasi tampil | | PASS / FAIL |
| 8 | Login akun B, lihat daftar utama | Data milik akun A tidak muncul di daftar akun B | | PASS / FAIL |
| 9 | Akun B paksa `update` data A lewat Console | 0 baris berubah, tanpa error | | PASS / FAIL |
| 10 | Logout, tekan Kembali di browser lalu muat ulang | Isi data dan tombol aksi tidak ditampilkan; tidak ada akses tanpa login | | PASS / FAIL |

## Ringkasan

| Jumlah PASS | Jumlah FAIL | Kesimpulan |
| --- | --- | --- |
| [n] | [n] | [layak demo / perlu perbaikan] |

**Catatan perbaikan:** [satu kalimat per FAIL, sertakan nama layar dan langkahnya].

**Uji lintas browser:** ulangi langkah 1, 4, dan 6 di browser kedua. Tulis browser yang gagal, bila ada.
