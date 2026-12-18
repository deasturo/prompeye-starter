# Template PRD — [Nama Aplikasimu]

> Isi satu halaman ini sebelum P8. Dipakai sebagai bahan prompt, bukan dokumen formal.
> Aturan kelas: **maksimal 2 fitur inti**. Fitur ketiga masuk bagian 3.

## 1. Ringkasan

**Aplikasi:** [nama] — [satu kalimat fungsi].

**Pengguna:** [satu orang konkret, misalnya "peserta kursus yang mencatat prompt"].

**Masalah:** [apa yang sekarang hilang atau merepotkan].

**Nilai:** [apa yang berubah setelah aplikasi ini ada].

**Batas MVP:** 2 fitur inti, [jumlah] layar, [jumlah] tabel.

## 2. Fitur MVP

### F1 — [nama fitur pertama]

[dua sampai tiga kalimat: siapa melakukan apa, dan apa hasilnya].

**Selesai bila:**
- [ ] [syarat yang bisa dilihat di layar]
- [ ] [syarat validasi, misalnya menolak isian terlalu pendek]
- [ ] [syarat pencarian atau filter, bila ada]

### F2 — [nama fitur kedua]

[dua sampai tiga kalimat: aksi utama dan siapa yang boleh melakukannya].

**Selesai bila:**
- [ ] [aturan yang dijaga database, bukan hanya tombol]
- [ ] [perubahan status di layar setelah aksi]
- [ ] [pengguna lain tidak bisa mengubah data orang lain]

## 3. Batasan scope (jangan dikerjakan)

Ditulis supaya build tidak molor. Ini keputusan scope, bukan kekurangan produk.

| Ditunda | Alasan |
| --- | --- |
| [fitur godaan pertama] | [kenapa belum perlu] |
| [fitur godaan kedua] | [kenapa belum perlu] |
| [fitur godaan ketiga] | [kenapa belum perlu] |

## 4. User flow & layar

```text
[Login] → [Layar utama] → [Detail] → ([aksi 1] / [aksi 2])
                ↘ [Tambah] → [Layar utama]
```

| # | Layar | Isi utama | Bukti yang diuji |
| --- | --- | --- | --- |
| 1 | [nama] | [elemen yang terlihat] | [operasi data] |
| 2 | [nama] | [elemen yang terlihat] | [operasi data] |
| 3 | [nama] | [elemen yang terlihat] | [operasi data] |

## 5. Data

| Tabel | Kolom penting | Aturan |
| --- | --- | --- |
| [nama] | [kolom] | [pemilik baris / validasi] |
| [nama] | [kolom] | [unik / relasi] |

**Rencana policy RLS:** siapa boleh membaca, menambah, mengubah, menghapus — satu baris per operasi.

**Di luar scope:** upload file, pembayaran, chat, peran admin, notifikasi.
