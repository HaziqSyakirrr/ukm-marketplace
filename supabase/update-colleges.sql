-- =====================================================================
-- UKM Marketplace - Kemas kini senarai kolej (OPSYENAL)
-- Jalankan dalam Supabase Dashboard > SQL Editor
--
-- Latar belakang:
-- - Tiada CHECK constraint pada lajur "college" dalam skema, jadi tiada
--   ALTER TABLE diperlukan untuk menukar senarai kolej.
-- - Walau bagaimanapun, iklan lama yang masih menggunakan kolej yang
--   dibuang perlu dikemas kini supaya penapis kolej berfungsi.
--
-- Kolej lama yang dibuang:
--   'Kolej Tan Sri Yaacob Latif (KTYL)'
--   'Kolej Prof. Khoo Kay Kim (KPKK)'
--   'Kolej Dr. Rais Yatim (KDRY)'
-- =====================================================================

-- 1. Lihat iklan yang menggunakan kolej lama (semak dahulu)
SELECT id, title, college
FROM public.listings
WHERE college IN (
  'Kolej Tan Sri Yaacob Latif (KTYL)',
  'Kolej Prof. Khoo Kay Kim (KPKK)',
  'Kolej Dr. Rais Yatim (KDRY)'
);

-- 2. Contoh kemas kini: alihkan iklan kolej lama ke kolej terdekat.
--    UBAH nilai di bawah mengikut kesesuaian (ini hanya cadangan):
UPDATE public.listings
SET college = 'Kolej Pendeta Za''ba (KPZ)'
WHERE college IN ('Kolej Tan Sri Yaacob Latif (KTYL)');

UPDATE public.listings
SET college = 'Kolej Burhanuddin Helmi (KBH)'
WHERE college IN ('Kolej Prof. Khoo Kay Kim (KPKK)');

UPDATE public.listings
SET college = 'Kolej Ibu Zain (KIZ)'
WHERE college IN ('Kolej Dr. Rais Yatim (KDRY)');

-- 3. (Pilihan, disyorkan) Tambah CHECK constraint supaya kolej lama
--    tidak boleh masuk semula melalui API terus:
ALTER TABLE public.listings
  DROP CONSTRAINT IF EXISTS listings_college_check;
ALTER TABLE public.listings
  ADD CONSTRAINT listings_college_check CHECK (college IN (
    'Kolej Aminuddin Baki (KAB)',
    'Kolej Burhanuddin Helmi (KBH)',
    'Kolej Dato'' Onn (KDO)',
    'Kolej Ibrahim Yaacob (KIY)',
    'Kolej Ibu Zain (KIZ)',
    'Kolej Keris Mas (KKM)',
    'Kolej Pendeta Za''ba (KPZ)',
    'Kolej Rahim Kajai (KRK)',
    'Kolej Tun Hussein Onn (KTHO)',
    'Kolej Ungku Omar (KUO)'
  ));
