"use client";

import { useSearchParams } from "next/navigation";
import { KATEGORI, KOLEJ } from "@/lib/constants";

/* Nama penuh kolej -> kod singkatan untuk pil */
const kodKolej = (penuh: string) =>
  penuh.match(/\(([^)]+)\)/)?.[1] ?? penuh;

export function IkonSimbol({ id, className }: { id: string; className?: string }) {
  return <svg className={className} aria-hidden="true"><use href={`#${id}`} /></svg>;
}

const IKON_KATEGORI: Record<string, string> = {
  Buku: "i-buku",
  Elektrik: "i-elektrik",
  Perabot: "i-perabot",
  Pakaian: "i-pakaian",
  "Lain-lain": "i-lain",
};

export function CategoryRail({ aktif }: { aktif?: string }) {
  const searchParams = useSearchParams();
  const kolej = searchParams.get("kolej") ?? "";

  const pautan = (kategori?: string) => {
    const p = new URLSearchParams();
    if (kategori) p.set("kategori", kategori);
    if (kolej) p.set("kolej", kolej);
    const qs = p.toString();
    return qs ? `/?${qs}` : "/";
  };

  return (
    <div className="rail cats">
      {KATEGORI.map((k) => (
        <a key={k} href={pautan(k)} className="cat songket" aria-pressed={aktif === k}>
          <IkonSimbol id={IKON_KATEGORI[k]} />
          <h3>{k}</h3>
        </a>
      ))}
    </div>
  );
}

export function KolejPills({ aktifKolej }: { aktifKolej?: string }) {
  const searchParams = useSearchParams();
  const kategori = searchParams.get("kategori") ?? "";

  return (
    <>
      <div className="pills">
        <span>Tapis ikut kolej</span>
        <a
          href={kategori ? `/?kategori=${encodeURIComponent(kategori)}` : "/"}
          className="pill"
          aria-pressed={!aktifKolej}
        >
          Semua
        </a>
        {KOLEJ.map((k) => {
          const kod = kodKolej(k);
          const p = new URLSearchParams();
          if (kategori) p.set("kategori", kategori);
          p.set("kolej", k);
          return (
            <a
              key={k}
              href={`/?${p.toString()}`}
              className="pill"
              aria-pressed={aktifKolej === k}
              title={k}
            >
              {kod}
            </a>
          );
        })}
      </div>
    </>
  );
}
