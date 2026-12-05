import Image from "next/image";
import Link from "next/link";

export interface Listing {
  id: string;
  title: string;
  price: number;
  category: string;
  college: string;
  condition: string;
  image_url: string | null;
  is_sold: boolean;
  created_at: string;
}

const KOLEJ_SINGKATAN = (college: string) => {
  const m = college.match(/\(([^)]+)\)/);
  return m ? m[1] : college;
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const umurJam =
    (Date.now() - new Date(listing.created_at).getTime()) / 36e5;
  const baru = umurJam < 48;

  return (
    <Link
      href={`/iklan/${listing.id}`}
      className="card-lift block overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
    >
      <div className="relative aspect-[4/3] bg-paper">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl text-line">
            🖼️
          </div>
        )}
        {/* Reben harga */}
        <span className="absolute bottom-2 left-0 rounded-r-full bg-primary px-3.5 py-1 text-sm font-bold text-white shadow-md shadow-primary-dark/30">
          RM{Number(listing.price).toFixed(2)}
        </span>
        {baru && !listing.is_sold && (
          <span className="absolute left-2 top-2 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-primary-dark shadow">
            BARU
          </span>
        )}
        {listing.is_sold && (
          <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-white shadow">
            DIJUAL
          </span>
        )}
      </div>
      <div className="p-3.5">
        <p className="mb-1.5 line-clamp-2 text-sm font-semibold text-ink">
          {listing.title}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-medium text-muted">{listing.condition}</span>
          <span className="rounded-full bg-royal/10 px-2.5 py-0.5 font-semibold text-royal">
            🏛️ {KOLEJ_SINGKATAN(listing.college)}
          </span>
        </div>
      </div>
    </Link>
  );
}
