import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import { KOLEJ } from "@/lib/constants";
import HeroCarousel, { IkonDefs } from "@/components/hero-carousel";
import { CategoryRail, KolejPills } from "@/components/category-rail";
import ListingRail, { RailArrows } from "@/components/listing-rail";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ q?: string; kategori?: string; kolej?: string; x?: string }>;
}

export default async function HomePage({ searchParams }: Props) {
  const { q, kategori, kolej } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select("*")
    .eq("is_sold", false)
    .order("created_at", { ascending: false });

  if (q) query = query.ilike("title", `%${q}%`);
  if (kategori) query = query.eq("category", kategori);
  if (kolej) query = query.eq("college", kolej);

  const { data: listings } = await query;

  // Angka sebenar dari pangkalan data (tiada angka rekaan)
  const jumlahIklan = listings?.length ?? 0;
  const kolejWakil = new Set(
    (listings ?? []).map((l) => l.college),
  ).size;

  const hasFilter = q || kategori || kolej;
  const kodKolej = kolej?.match(/\(([^)]+)\)/)?.[1];
  const subTajuk = [
    kategori,
    kodKolej && `Kolej ${kodKolej}`,
    q && `“${q}”`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <IkonDefs />
      {!hasFilter && <HeroCarousel />}

      {/* Jalur carian */}
      <div className="find">
        <div className="wrap">
          <form method="get" className="fg" role="search">
            <div className="search">
              <input
                type="search"
                name="q"
                defaultValue={q ?? ""}
                placeholder="Cari kalkulator, buku, kipas..."
                aria-label="Cari barang"
              />
              <button className="btn gold" type="submit">
                Cari
              </button>
            </div>
            {hasFilter && (
              <Link href="/" className="btn line" style={{ color: "var(--m1)" }}>
                Kosongkan ✕
              </Link>
            )}
          </form>
          {jumlahIklan > 0 && (
            <div className="kolej-line stats" style={{ justifyContent: "center" }}>
              <div className="stat">
                <b>{jumlahIklan}</b>
                <span>iklan aktif</span>
              </div>
              <i className="dia" />
              <div className="stat">
                <b>{kolejWakil}</b>
                <span>kolej terlibat</span>
              </div>
              <i className="dia" />
              <div className="stat">
                <b>RM0</b>
                <span>yuran</span>
              </div>
            </div>
          )}
          {/* Penapis kolej (dikirim sebagai borang GET juga) */}
          <form method="get" className="kolej-line" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            {q && <input type="hidden" name="q" value={q} />}
            <select
              name="kolej"
              defaultValue={kolej ?? ""}
              aria-label="Tapis ikut kolej"
              style={{
                flex: 1,
                minWidth: 220,
                border: "1px solid var(--line)",
                background: "var(--bg)",
                color: "var(--ink)",
                font: "15px var(--font-jost), sans-serif",
                padding: "12px 14px",
                minHeight: 46,
              }}
            >
              <option value="">Semua kolej</option>
              {KOLEJ.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <button className="btn line" type="submit" style={{ color: "var(--m1)" }}>
              Tapis
            </button>
          </form>
        </div>
      </div>

      {/* Kategori */}
      <section className="wrap sec" id="kategori">
        <div className="head">
          <div>
            <h2>Kategori pilihan</h2>
            <svg className="orn" viewBox="0 0 150 14" aria-hidden="true">
              <path d="M0 7h58M92 7h58" stroke="#ffc72c" />
              <path d="M75 1 81 7 75 13 69 7Z" fill="#ffc72c" />
              <path d="M63 7l3-3 3 3-3 3ZM81 7l3-3 3 3-3 3Z" fill="none" stroke="#ffc72c" />
            </svg>
          </div>
        </div>
        <Suspense>
          <CategoryRail aktif={kategori} />
        </Suspense>
        <Suspense>
          <KolejPills aktifKolej={kolej} />
        </Suspense>
      </section>

      {/* Senarai */}
      <section className="wrap sec" id="terkini" style={{ paddingTop: 0 }}>
        <div className="head">
          <div>
            <h2>{hasFilter ? "Hasil carian" : "Baru disenaraikan"}</h2>
            <p>{subTajuk || "Pilihan terkini dari warga UKM"}</p>
          </div>
          <RailArrows sasaran="#terkini .rail" />
        </div>
        <ListingRail listings={listings ?? []} />
        <p className="note">
          Tekan pada barang untuk lihat butiran dan hubungi penjual melalui
          WhatsApp.
        </p>
      </section>

      {/* Cara guna */}
      <section className="how" id="cara">
        <div className="wrap sec">
          <div className="head" style={{ justifyContent: "center", textAlign: "center" }}>
            <div>
              <h2>Cara guna</h2>
              <p>Tiga langkah, siap dalam satu petang.</p>
            </div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="ar">
                <svg aria-hidden="true"><use href="#i-daftar" /></svg>
              </div>
              <em>Pertama</em>
              <h3>Daftar dengan e-mel UKM</h3>
              <p>
                Akaun @siswa.ukm.edu.my sahaja, jadi setiap penjual dan pembeli
                ialah warga kampus.
              </p>
            </div>
            <div className="step">
              <div className="ar">
                <svg aria-hidden="true"><use href="#i-lain" /></svg>
              </div>
              <em>Kedua</em>
              <h3>Senarai atau cari barang</h3>
              <p>
                Ambil gambar, letak harga dan kolej. Pembeli tapis ikut
                kategori dan kolej terdekat.
              </p>
            </div>
            <div className="step">
              <div className="ar">
                <svg aria-hidden="true"><use href="#i-jumpa" /></svg>
              </div>
              <em>Ketiga</em>
              <h3>Jumpa dan berurus niaga</h3>
              <p>
                WhatsApp penjual terus, jumpa di lobi kolej atau perpustakaan,
                bayar tunai atau DuitNow.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
