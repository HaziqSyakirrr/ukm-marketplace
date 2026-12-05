"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { KATEGORI } from "@/lib/constants";

/* Ikon garis nipis emas (SVG stroke, tanpa emoji) */
function IkonKategori({ nama }: { nama: string }) {
  const ciri = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (nama) {
    case "Buku":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" {...ciri}>
          <path d="M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2V5Z" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
          <path d="M7 7h2M15 7h2" />
        </svg>
      );
    case "Elektrik":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" {...ciri}>
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      );
    case "Perabot":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" {...ciri}>
          <path d="M6 11V4h12v7" />
          <path d="M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 1 1 3 2v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 1 1-2Z" />
        </svg>
      );
    case "Pakaian":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" {...ciri}>
          <path d="M9 3 4 6l2 4 1-1v12h10V9l1 1 2-4-5-3a3 3 0 0 1-6 0Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold" {...ciri}>
          <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
          <path d="M3 8l9 5 9-5M12 13v8" />
        </svg>
      );
  }
}

export default function CategoryTiles({ aktif }: { aktif?: string }) {
  const searchParams = useSearchParams();
  const kolejDipilih = searchParams.get("kolej") ?? "";

  return (
    <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
      <Link
        href={
          kolejDipilih ? `/?kolej=${encodeURIComponent(kolejDipilih)}` : "/"
        }
        className={`arch-tile flex flex-col items-center border px-2 py-4 transition-all ${
          !aktif
            ? "border-primary bg-primary text-white shadow-md shadow-primary-dark/25"
            : "border-line bg-white text-ink hover:border-primary hover:shadow-sm"
        }`}
      >
        <span className={aktif ? "text-primary" : "text-gold"}>
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 3 3 8l9 5 9-5-9-5Z" />
            <path d="M3 8v8l9 5 9-5V8" />
          </svg>
        </span>
        <span className="mt-1.5 text-xs font-medium">Semua</span>
      </Link>
      {KATEGORI.map((k) => {
        const dipilih = aktif === k;
        return (
          <Link
            key={k}
            href={`/?kategori=${encodeURIComponent(k)}${
              kolejDipilih ? `&kolej=${encodeURIComponent(kolejDipilih)}` : ""
            }`}
            className={`arch-tile flex flex-col items-center border px-2 py-4 transition-all ${
              dipilih
                ? "border-primary bg-primary text-white shadow-md shadow-primary-dark/25"
                : "border-line bg-white text-ink hover:border-primary hover:shadow-sm"
            }`}
          >
            <IkonKategori nama={k} />
            <span className="mt-1.5 text-xs font-medium">{k}</span>
          </Link>
        );
      })}
    </div>
  );
}
