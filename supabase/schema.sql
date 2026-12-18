-- Skema Prompeye: dua tabel, tidak lebih.
-- Jalankan seluruh berkas ini di Supabase -> SQL Editor (P9).
-- Bagian RLS di bawah sengaja dikomentari: peserta membuka komentarnya
-- satu per satu setelah tabel terisi data.

-- ============================================================
-- 1. Tabel
-- ============================================================

create table if not exists public.prompts (
  id         uuid primary key default gen_random_uuid(),
  title      text not null check (char_length(title) between 3 and 80),
  body       text not null check (char_length(body) between 10 and 4000),
  tags       text[] not null default '{}',
  upvotes    integer not null default 0,
  -- Klien tidak mengirim user_id; nilai diambil dari sesi login.
  -- Jadi pemilik baris tidak bisa dipalsukan dari browser.
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists prompts_created_at_idx on public.prompts (created_at desc);

-- Satu baris = satu upvote. Aturan "satu upvote per user per prompt"
-- dijamin unique constraint ini, bukan oleh if di React.
create table if not exists public.upvotes (
  id         uuid primary key default gen_random_uuid(),
  prompt_id  uuid not null references public.prompts(id) on delete cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint upvotes_satu_per_user unique (prompt_id, user_id)
);

create index if not exists upvotes_prompt_id_idx on public.upvotes (prompt_id);

-- Catatan untuk P8: kolom prompts.upvotes hanya dipakai data dummy.
-- Di P9 jumlah upvote dihitung dari tabel upvotes, misalnya:
--   supabase.from('prompts').select('*, upvotes(count)')

-- ============================================================
-- 2. Row Level Security — buka komentar setelah tabel siap
-- ============================================================
-- Aturan kelas: RLS aktif tanpa policy = tabel terlihat kosong.
-- Kosong belum tentu aman; bisa jadi ada operasi yang belum dijawab.

-- alter table public.prompts enable row level security;
-- alter table public.upvotes enable row level security;

-- --- prompts -------------------------------------------------
-- Siapa boleh membaca? Semua pengguna yang sudah login.
-- create policy "prompts baca" on public.prompts
--   for select to authenticated using (true);

-- Siapa boleh menambah? Hanya atas namanya sendiri.
-- create policy "prompts tambah milik sendiri" on public.prompts
--   for insert to authenticated with check (auth.uid() = user_id);

-- Siapa boleh mengubah? Hanya pemilik baris.
-- create policy "prompts ubah milik sendiri" on public.prompts
--   for update to authenticated
--   using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Siapa boleh menghapus? Hanya pemilik baris.
-- create policy "prompts hapus milik sendiri" on public.prompts
--   for delete to authenticated using (auth.uid() = user_id);

-- --- upvotes -------------------------------------------------
-- Semua pengguna login boleh melihat jumlah upvote.
-- create policy "upvotes baca" on public.upvotes
--   for select to authenticated using (true);

-- Upvote kedua oleh orang yang sama ditolak unique constraint.
-- create policy "upvotes tambah milik sendiri" on public.upvotes
--   for insert to authenticated with check (auth.uid() = user_id);

-- Upvote bisa dibatalkan: hapus baris milik sendiri.
-- create policy "upvotes hapus milik sendiri" on public.upvotes
--   for delete to authenticated using (auth.uid() = user_id);

-- Sengaja tidak ada policy UPDATE untuk upvotes.
-- Upvote tidak pernah diubah, hanya ditambah atau dihapus.
-- Tanpa policy update, permintaan update ditolak database.

-- ============================================================
-- 3. Uji cepat setelah policy aktif (dua akun)
-- ============================================================
-- Login sebagai B, lalu di Console browser:
--   update dari B ke prompt milik A  -> 0 baris berubah, tanpa error
--   upvote dua kali prompt yang sama -> duplicate key, bukan upvote ganda
