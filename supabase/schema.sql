-- =====================================================================
-- UKM Marketplace - Skema Supabase
-- Jalankan keseluruhan fail ini dalam Supabase Dashboard > SQL Editor
-- =====================================================================

-- 1. Jadual utama ------------------------------------------------------

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 120),
  description text,
  price numeric(10, 2) not null check (price >= 0),
  category text not null check (category in
    ('Buku', 'Elektrik', 'Perabot', 'Pakaian', 'Lain-lain')),
  college text not null check (college in (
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
  )),
  condition text not null,
  whatsapp text not null,
  image_url text,
  is_sold boolean not null default false,
  created_at timestamptz not null default now()
);

create index listings_created_at_idx on public.listings (created_at desc);
create index listings_category_idx on public.listings (category);
create index listings_college_idx on public.listings (college);

-- 2. Baris-halaman (Row Level Security) --------------------------------

alter table public.listings enable row level security;

-- Semua orang (termasuk pelawat tanpa akaun) boleh lihat iklan
create policy "Semua orang boleh lihat iklan"
  on public.listings for select
  using (true);

-- Hanya pemilik boleh cipta iklan (dan user_id mesti sepadan)
create policy "Pemilik boleh cipta iklan"
  on public.listings for insert
  with check (auth.uid() = user_id);

-- Hanya pemilik boleh kemaskini (tanda sudah dijual)
create policy "Pemilik boleh kemaskini iklan"
  on public.listings for update
  using (auth.uid() = user_id);

-- Hanya pemilik boleh padam
create policy "Pemilik boleh padam iklan"
  on public.listings for delete
  using (auth.uid() = user_id);

-- 3. Storage bucket untuk gambar ----------------------------------------

insert into storage.buckets (id, name, public)
values ('listings', 'listings', true)
on conflict (id) do nothing;

-- Laluan fail: listings/<user_id>/<nama_fail>  -- hanya pemilik boleh muat naik
create policy "Pemilik boleh muat naik gambar"
  on storage.objects for insert
  with check (bucket_id = 'listings'
    and (storage.foldername(name))[1] = auth.uid()::text);

-- Imej awam boleh dibaca sesiapa (bucket public; policy ini mempertahankan
-- kes jika bucket ditukar kepada peribadi)
create policy "Gambar awam boleh dibaca"
  on storage.objects for select
  using (bucket_id = 'listings');

-- 4. Sekatan e-mel @siswa.ukm.edu.my ------------------------------------
-- Trigger ini disemak SELEPAS e-mel dihantar oleh Supabase Auth (hook).
-- Pilihan A (paling mudah): Dashboard > Authentication > Signups > Email
--   > "Allowed email domains" dan tambah: siswa.ukm.edu.my
-- Pilihan B (di bawah): Database trigger yang menahan signup domain lain.

create or replace function public.restrict_signup_domain()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is null
     or lower(new.email) not like '%@siswa.ukm.edu.my' then
    raise exception 'Hanya e-mel @siswa.ukm.edu.my dibenarkan berdaftar';
  end if;
  return new;
end;
$$;

drop trigger if exists restrict_signup_domain_trigger on auth.users;
create trigger restrict_signup_domain_trigger
  before insert on auth.users
  for each row execute function public.restrict_signup_domain();
