"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* Ikon garis nipis emas — simbol SVG dari reka rujukan */
const IKON: Record<string, string> = {
  Buku: "i-buku",
  Elektrik: "i-elektrik",
  Perabot: "i-perabot",
  Pakaian: "i-pakaian",
  "Lain-lain": "i-lain",
  kalkulator: "i-kalk",
  cerek: "i-cerek",
  tilam: "i-tilam",
};

export function SimbolIkon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

/* Definisi simbol SVG global (dirender sekali di layout halaman utama) */
export function IkonDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <symbol id="i-buku" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 12h30a6 6 0 0 1 6 6v36H18a6 6 0 0 1-6-6Z"/><path d="M18 54a6 6 0 0 1 0-12h30"/><path d="M22 20h18M22 26h12"/></symbol>
        <symbol id="i-elektrik" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><circle cx="32" cy="26" r="19"/><circle cx="32" cy="26" r="3"/><path d="M33 23c-1-8 3-12 9-12-1 6-4 10-9 12ZM35 28c8 1 11 6 9 11-6-1-9-6-9-11ZM29 28c-6 5-12 5-14 0 5-3 10-3 14 0Z"/><path d="M32 45v8M22 55h20"/></symbol>
        <symbol id="i-perabot" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M20 8h24v24H20ZM15 32h34v6H15ZM19 38v18M45 38v18M19 48h26"/><path d="M26 14h12M26 20h12"/></symbol>
        <symbol id="i-pakaian" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M24 8 12 16l5 10 5-3v33h20V23l5 3 5-10-12-8c-2 4-5 6-8 6s-6-2-8-6Z"/><path d="M22 40h20M22 46h20" strokeDasharray="2 3"/></symbol>
        <symbol id="i-lain" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M14 22h36l-3 32H17Z"/><path d="M24 22v-6a8 8 0 0 1 16 0v6"/><path d="M32 32l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z"/></symbol>
        <symbol id="i-daftar" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="8" y="14" width="48" height="36" rx="3"/><path d="m8 18 24 18 24-18"/></symbol>
        <symbol id="i-jumpa" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M6 34l10-10 10 4 6-4 6 4 10-4 10 10-12 12-8-6-6 4-6-4-8 6Z"/><path d="M26 28l-4 8M38 28l4 8"/></symbol>
      </defs>
    </svg>
  );
}

/* Gerbang ukiran (dari reka rujukan) dengan ikon di tengah */
export function ArchArt({ ikon }: { ikon: string }) {
  return (
    <div className="arch">
      <svg viewBox="0 0 320 400" aria-hidden="true">
        <defs>
          <clipPath id="arch-clip">
            <path d="M30 392V160a130 130 0 0 1 260 0v232Z" />
          </clipPath>
          <pattern id="arch-songket" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M16 1 31 16 16 31 1 16Z" fill="none" stroke="#ffd65c" strokeOpacity=".28" />
            <circle cx="16" cy="16" r="1.5" fill="#ffd65c" fillOpacity=".5" />
          </pattern>
          <linearGradient id="arch-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".1" />
            <stop offset="1" stopColor="#000" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <path d="M14 396V160a146 146 0 0 1 292 0v236Z" fill="none" stroke="#ffc72c" strokeWidth="1.5" />
        <path d="M30 392V160a130 130 0 0 1 260 0v232Z" fill="rgba(0,0,0,.25)" />
        <g clipPath="url(#arch-clip)">
          <rect width="320" height="400" fill="url(#arch-songket)" />
          <rect width="320" height="400" fill="url(#arch-grad)" />
          <path d="M30 392 43 362 56 392 69 362 82 392 95 362 108 392 121 362 134 392 147 362 160 392 173 362 186 392 199 362 212 392 225 362 238 392 251 362 264 392 277 362 290 392" fill="none" stroke="#ffc72c" strokeWidth="1.5" />
        </g>
        <path d="M30 392V160a130 130 0 0 1 260 0v232" fill="none" stroke="#ffd65c" strokeWidth="1" />
        <circle cx="160" cy="205" r="84" fill="rgba(0,0,0,.28)" stroke="#ffc72c" strokeOpacity=".6" />
        <use href={`#${ikon}`} x="108" y="153" width="104" height="104" style={{ color: "#ffd65c" }} />
        <path d="M160 20l8 8-8 8-8-8Z" fill="#ffd65c" />
      </svg>
    </div>
  );
}

const SLAID = [
  {
    kick: "Selamat datang",
    tajuk: "Pasar Siswa UKM",
    takhira:
      "Jual beli barang terpakai sesama warga kampus. Jumpa terus di kolej, berurusan secara langsung, tanpa yuran platform.",
    cta: { teks: "Mula membeli", pautan: "/?x=terkini" },
    ikon: "i-lain",
    kelas: "s0",
  },
  {
    kick: "Musim peperiksaan",
    tajuk: "Buku rujukan senior, separuh harga",
    takhira:
      "Cari buku teks dan nota kuliah yang dijual oleh pelajar lain, ikut kategori dan kolej.",
    cta: { teks: "Lihat buku", pautan: "/?kategori=Buku" },
    ikon: "i-buku",
    kelas: "s1",
  },
  {
    kick: "Pindah kolej?",
    tajuk: "Barang lama anda, rezeki orang lain",
    takhira:
      "Senaraikan barang anda dengan gambar, harga dan kolej. Pembeli berdekatan boleh datang ambil sendiri.",
    cta: { teks: "Jual sekarang", pautan: "/cipta-iklan" },
    ikon: "i-perabot",
    kelas: "s2",
  },
];

export default function HeroCarousel() {
  const slaidRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  function pergi(i: number) {
    const el = slaidRef.current;
    if (!el) return;
    const idx = (i + SLAID.length) % SLAID.length;
    setCur(idx);
    el.scrollTo({ left: idx * el.clientWidth });
  }

  function berhenti() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(
      () => pergi((cur + 1) % SLAID.length),
      6000,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Sorotan">
      <div className="slides" ref={slaidRef}>
        {SLAID.map((s, i) => (
          <div
            key={i}
            className={`slide ${s.kelas}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} daripada ${SLAID.length}`}
          >
            <div className="songket" />
            <div className="wrap sg">
              <div>
                <p className="kick">{s.kick}</p>
                {i === 0 ? <h1>{s.tajuk}</h1> : <h2>{s.tajuk}</h2>}
                <p>{s.takhira}</p>
                <div className="acts">
                  <Link className="btn gold" href={s.cta.pautan}>
                    {s.cta.teks}
                  </Link>
                </div>
              </div>
              <ArchArt ikon={s.ikon} />
            </div>
          </div>
        ))}
      </div>

      <div className="ctrl wrap">
        <button className="arw" onClick={() => { pergi(cur - 1); berhenti(); }} aria-label="Sebelumnya">‹</button>
        <div className="dots">
          {SLAID.map((_, i) => (
            <button
              key={i}
              className="dot"
              aria-label={`Slaid ${i + 1}`}
              aria-current={i === cur}
              onClick={() => { pergi(i); berhenti(); }}
            />
          ))}
        </div>
        <button className="arw" onClick={() => { pergi(cur + 1); berhenti(); }} aria-label="Seterusnya">›</button>
        <span className="num">{cur + 1} / {SLAID.length}</span>
      </div>
      <div className="rebung" />
    </section>
  );
}

export { IKON };
