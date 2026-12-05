# UKM Marketplace

Marketplace mudah alih untuk pelajar UKM membeli dan menjual barang terpakai.
Dibina dengan Next.js (App Router, TypeScript, Tailwind v4) + Supabase (Auth, Postgres, Storage).

## Ciri-ciri

- Log masuk pautan ajaib (magic link) — hanya e-mel `@siswa.ukm.edu.my` dibenarkan
- Cipta iklan: gambar, tajuk, harga RM, kategori, kolej, keadaan, nombor WhatsApp
- Laman utama: grid iklan, carian, penapis kategori & kolej, terbaru dahulu
- Laman iklan dengan butang "WhatsApp Penjual" (pautan wa.me dengan mesej sedia)
- "Senarai saya": tanda sudah dijual / padam
- Antara muka dalam Bahasa Melayu

## Persediaan

Lihat [SETUP.md](SETUP.md) untuk arahan langkah demi langkah (Supabase + persekitaran tempatan).

## Menjalankan

```bash
npm install
cp .env.local.example .env.local   # isi nilai Supabase anda
npm run dev
```
