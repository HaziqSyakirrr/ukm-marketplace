-- =====================================================================
-- UKM Marketplace - Buka akses bacaan awam (migration)
-- Jalankan sekali dalam Supabase Dashboard > SQL Editor
--
-- Tujuan: pelawat tanpa akaun (anon) boleh lihat iklan dan gambar.
-- Tulisan (cipta/kemaskini/padam) kekal terhad kepada pemilik.
-- =====================================================================

-- 1. Iklan: benarkan SELECT kepada anon + authenticated
DROP POLICY IF EXISTS "Semua pengguna boleh lihat iklan" ON public.listings;
CREATE POLICY "Semua orang boleh lihat iklan"
  ON public.listings FOR SELECT
  USING (true);

-- 2. Storage: pastikan bacaan gambar awam walaupun bucket peribadi
DROP POLICY IF EXISTS "Gambar awam boleh dibaca" ON storage.objects;
CREATE POLICY "Gambar awam boleh dibaca"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'listings');

-- (Bucket 'listings' dicipta sebagai public dalam schema.sql; jika ia
--  sudah wujud dan public, langkah 2 hanyalah lapisan tambahan.)

-- 3. Semak polisi selepas migration (pilihan)
SELECT schemaname, tablename, policyname, cmd, roles, qual
FROM pg_policies
WHERE tablename = 'listings';
