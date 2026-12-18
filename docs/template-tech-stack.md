# Template Keputusan Tech Stack

> Satu halaman, diisi sebagai PR sebelum P8. Tujuh baris, tidak lebih.
> Kelas memakai stack yang sama supaya mentor bisa membantu tanpa bertanya "kamu pakai apa?".

| # | Baris | Isi | Alasan satu baris |
| --- | --- | --- | --- |
| 1 | Aplikasi | [nama + satu kalimat fungsi] | [masalah yang dijawab] |
| 2 | Pengguna | [satu orang konkret] | [bukan "semua orang"] |
| 3 | 2 fitur inti | [disalin dari PRD, maksimal dua] | [kenapa dua ini yang pertama] |
| 4 | Front-end | React + Vite + Tailwind | Satu bahasa (JS/JSX), dev server instan |
| 5 | Data & login | Supabase (auth + Postgres + RLS) | Auth, tabel, dan policy dalam satu dashboard |
| 6 | Deploy | Vercel Hobby | Deploy langsung dari repo GitHub |
| 7 | Tidak dipakai | [minimal tiga: pembayaran, chat, upload file] | [kenapa ditunda] |

## Gejala salah pilih

| Gejala | Artinya |
| --- | --- |
| Butuh template terpisah untuk tiap halaman | Front-end belum satu bahasa |
| Menyalin CSS framework lain di tengah build | Styling belum diputuskan |
| Menyimpan password sendiri di tabel | Auth belum dipakai |
| Menyewa server untuk MVP | Deploy terlalu berat |

## Aturan

- Baris 7 wajib terisi. Daftar "tidak dipakai" mencegah fitur ketiga masuk di P9.
- Menyimpang dari baris 4–6 butuh alasan tertulis di bagian ini, bukan di kelas.
- Kalau ragu, ikuti stack kelas. Waktu kursus habis untuk belajar alur, bukan memilih alat.
