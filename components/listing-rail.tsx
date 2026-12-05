"use client";

import { useRef, useState, useEffect } from "react";
import ItemCard from "@/components/item-card";
import type { Listing } from "@/components/listing-card-old";

export default function ListingRail({ listings }: { listings: Listing[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  function skrol(arah: number) {
    const el = railRef.current;
    if (!el) return;
    const w = el.firstElementChild?.getBoundingClientRect().width || 240;
    el.scrollBy({ left: arah * (w + 20) * 2 });
  }

  if (listings.length === 0) {
    return (
      <div className="empty">
        Tiada barang sepadan lagi. Cuba kolej atau kategori lain.
      </div>
    );
  }

  return (
    <div className="rail items" ref={railRef}>
      {listings.map((l, i) => (
        <ItemCard key={l.id} listing={l} tone={i % 2 ? "t2" : ""} />
      ))}
    </div>
  );
}

export function RailArrows({ sasaran }: { sasaran: string }) {
  return (
    <div className="pn">
      <button
        className="arw"
        aria-label="Sebelumnya"
        onClick={() => {
          const el = document.querySelector<HTMLElement>(sasaran);
          if (!el) return;
          const w = el.firstElementChild?.getBoundingClientRect().width || 240;
          el.scrollBy({ left: -(w + 20) * 2, behavior: "smooth" });
        }}
      >
        ‹
      </button>
      <button
        className="arw"
        aria-label="Seterusnya"
        onClick={() => {
          const el = document.querySelector<HTMLElement>(sasaran);
          if (!el) return;
          const w = el.firstElementChild?.getBoundingClientRect().width || 240;
          el.scrollBy({ left: (w + 20) * 2, behavior: "smooth" });
        }}
      >
        ›
      </button>
    </div>
  );
}
