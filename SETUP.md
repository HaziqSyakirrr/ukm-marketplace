# Panduan Persediaan (Setup)

## Langkah 1 — Cipta projek Supabase

1. Pergi ke [https://supabase.com](https://supabase.com) dan daftar/log masuk.
2. Klik **New project**, pilih organisasi, beri nama (cth. `ukm-marketplace`),
   tetapkan kata laluan DB, dan pilih rantau terdekat (cth. Singapore).
3. Tunggu projek siap (~2 minit).

## Langkah 2 — Jalankan skema SQL

1. Dalam dashboard Supabase, buka **SQL Editor** → **New query**.
2. Salin keseluruhan kandungan [`supabase/schema.sql`](supabase/schema.sql) dan klik **Run**.
3. Ini akan mencipta:
   - Jadual `listings` dengan indeks
   - Polisi Row Level Security (RLS) — hanya pemilik boleh ubah/padam iklan sendiri
   - Bucket storage `listings` (awam untuk bacaan) + polisi muat naik
   - Trigger yang menahan pendaftaran e-mel selain `@siswa.ukm.edu.my`

## Langkah 3 — Konfigurasi Auth

1. Buka **Authentication → URL Configuration**:
   - **Site URL**: `http://localhost:3000` (kemudian tukar ke domain produksi anda selepas deploy)
   - **Redirect URLs**: tambah `http://localhost:3000/auth/callback`
     (dan `https://domain-anda.com/auth/callback` untuk produksi)
2. Sekatan domain e-mel — trigger dalam `schema.sql` sudah menahannya di
   peringkat DB, tetapi sebagai lapisan tambahan anda boleh buka
   **Authentication → Signups** dan aktifkan **"Allowed email domains"**
   dengan nilai `siswa.ukm.edu.my`.
3. (Pilihan) **Authentication → Emails**: ubat suhu templat e-mel magic link
   ke Bahasa Melayu jika mahu.

## Langkah 4 — Dapatkan kunci API

1. Buka **Project Settings → API**.
2. Salin **Project URL** dan **anon public key**.

## Langkah 5 — Konfigurasi projek tempatan

```bash
cd ukm-marketplace
npm install
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

## Langkah 6 — Jalankan

```bash
npm run dev
```

Buka `http://localhost:3000`. Log masuk dengan e-mel `@siswa.ukm.edu.my`
anda — pautan ajaib akan dihantar ke kotak masuk.

> **Ujian tempatan**: e-mel mungkin masuk ke folder spam. Untuk ujian tanpa
> e-mel sebenar, anda boleh aktifkan **Authentication → Providers → Email →
> "Confirm email"** dimatikan buat sementara, atau gunakan resender seperti
> Resend/SMTP tersendiri dalam **Authentication → SMTP Settings**.

## Langkah 7 — Deploy (pilihan)

1. Deploy ke [Vercel](https://vercel.com) (import repo Git anda).
2. Tambah env vars `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   dalam tetapan projek Vercel.
3. Dalam Supabase **Authentication → URL Configuration**, kemas kini:
   - Site URL → domain Vercel anda
   - Redirect URLs → tambah `https://domain-anda.vercel.app/auth/callback`

## Nota keselamatan

- Hanya **anon key** digunakan dalam klient — jangan letak `service_role` key
  dalam kod frontend.
- RLS memastikan pengguna hanya boleh mengubah iklan sendiri walaupun
  seseorang cuba panggil API secara terus.
- Imej di public bucket — sesiapa boleh baca URL, tetapi hanya pengguna
  bertapor masuk boleh muat naik ke folder sendiri (`listings/<user_id>/...`).
