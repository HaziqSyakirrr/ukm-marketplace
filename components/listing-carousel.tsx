"use client";

import { useRef, useState, useEffect } from "react";
import ListingCard, { type Listing } from "@/components/listing-card";

export default function ListingCarousel({ listings }: { listings: Listing[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [bolehKiri, setBolehKiri] = useState(false);
  const [bolehKanan, setBolehKanan] = useState(true);

  function kemaskiniAnakPanah() {
    const el = trackRef.current;
    if (!el) return;
    setBolehKiri(el.scrollLeft > 4);
    setBolehKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    kemaskiniAnakPanah();
  }, [listings]);

  function skrol(arah: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const kad = el.querySelector<HTMLElement>("[data-kad]");
    const langkah = kad ? kad.offsetWidth + 16 : 280;
    el.scrollBy({ left: arah * langkah, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={kemaskiniAnakPanah}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2"
      >
        {listings.map((l) => (
          <div
            key={l.id}
            data-kad
            className="w-[72%] shrink-0 snap-start sm:w-[46%]"
          >
            <ListingCard listing={l} />
          </div>
        ))}
      </div>

      {bolehKiri && (
        <button
          aria-label="Sekarang sebelum"
          onClick={() => skrol(-1)}
          className="absolute -left-1 top-[38%] z-10 rounded-full border border-gold bg-white px-2.5 py-1.5 text-primary shadow-md hover:bg-gold/20"
        >
          ‹
        </button>
      )}
      {bolehKanan && listings.length > 1 && (
        <button
          aria-label="Sekarang seterusnya"
          onClick={() => skrol(1)}
          className="absolute -right-1 top-[38%] z-10 rounded-full border border-gold bg-white px-2.5 py-1.5 text-primary shadow-md hover:bg-gold/20"
        >
          ›
        </button>
      )}
    </div>
  );
}
