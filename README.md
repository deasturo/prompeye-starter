# Prompeye — Starter Repo Kelas

Kerangka aplikasi yang dipakai dari P8 (UI) sampai P15 (deploy).
Satu layar awal: **Daftar Prompt Saya** — sidebar navigasi, kondisi kosong, dan tiga kartu prompt dari data dummy (7 kolom PRD).

React + Vite + Tailwind CSS v4 + Supabase. Tanpa router, tanpa state management, tanpa TypeScript.

## Menjalankan di laptop

1. `git clone <url-repo-ini> prompeye && cd prompeye`
2. `npm install`
3. `cp .env.example .env.local` (PowerShell: `Copy-Item .env.example .env.local`)
4. Buka `.env.local`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari dashboard Supabase.
5. `npm run dev` — buka alamat yang tercetak di terminal, biasanya `http://localhost:5173`.

Data di P8 masih dummy. Supabase belum dipanggil sampai P9, jadi langkah 3 dan 4 boleh ditunda.

## Lima berkas yang paling penting

| Berkas | Isinya | Kapan dibuka |
| --- | --- | --- |
| `src/App.jsx` | Kerangka layar Daftar Prompt Saya: sidebar + grid kartu | Setiap kali mengubah susunan layar |
| `src/components/PromptCard.jsx` | Satu kartu prompt (judul, deskripsi, badge, waktu) | P8, saat merapikan kartu |
| `src/lib/supabase.js` | Klien Supabase, membaca dua variabel env | P9, saat data dummy diganti data nyata |
| `supabase/schema.sql` | Dua tabel + policy RLS (dikomentari) | P9, dijalankan di SQL Editor |
| `.env.local` | URL + anon key proyek Supabase | P9 dan P15; tidak pernah di-commit |

Sisanya: `index.html` (satu div tempat React menempel), `src/main.jsx` (titik masuk), `src/index.css` (import Tailwind + token warna), `src/data/prompts.js` (tiga prompt dummy), `src/components/EmptyState.jsx` (layar kondisi belum ada prompt).

## Aturan RLS

- RLS aktif di **setiap** tabel. RLS aktif tanpa policy = tabel terlihat kosong untuk klien.
- `prompts`: semua pengguna login boleh membaca; menambah, mengubah, menghapus hanya baris milik sendiri (`auth.uid() = user_id`).
- `upvotes`: boleh dibaca semua pengguna login; menambah dan menghapus hanya milik sendiri.
- Satu upvote per pengguna per prompt dijaga `unique (prompt_id, user_id)` di database, bukan oleh `if` di React.
- Tidak ada policy UPDATE untuk `upvotes`. Upvote ditambah atau dihapus, tidak diubah.
- Menyembunyikan tombol hanya mengubah tampilan. Membuktikan aturan berjalan berarti mencoba `update` lewat Console dan mendapat **0 baris berubah**.

## Aturan rahasia

- Hanya variabel berawalan `VITE_` yang sampai ke browser. Nama variabel harus persis.
- Anon key **memang terlihat** di browser. Itu bukan kebocoran; RLS yang menjaga data.
- `service_role` key tidak pernah dipakai di frontend dan tidak pernah masuk repo.
- `.env.local` ditutup `.gitignore` (pola `*.local`). Cek dengan `git check-ignore -v .env.local`.
- Kredensial diisi ulang di dashboard Vercel pada P15, bukan dibaca dari repo.

## Memakai folder ini sebagai repo sendiri

Folder `starter/` berdiri sendiri: ia punya `package.json` dan `.gitignore` sendiri dan bisa dipindah ke repo terpisah tanpa mengubah kode.

1. Buat repo baru di GitHub, lalu unggah isi folder ini sebagai commit pertama.
2. Di GitHub, aktifkan **Settings → Template repository**.
3. Peserta menekan **Use this template** untuk mendapatkan salinan bersih tanpa riwayat commit kelas.

Jangan mengunggah `.env.local`, `node_modules/`, atau `dist/`.
