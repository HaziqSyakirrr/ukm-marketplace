import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/components/listing-card-old";

export interface ItemCardProps {
  listing: Listing;
  tone?: string; // kelas ton latar: "" | "t2"
}

const kodKolej = (penuh: string) => penuh.match(/\(([^)]+)\)/)?.[1] ?? penuh;

export default function ItemCard({ listing, tone = "" }: ItemCardProps) {
  const umurJam =
    (Date.now() - new Date(listing.created_at).getTime()) / 36e5;
  const baru = umurJam < 48 && !listing.is_sold;

  return (
    <Link href={`/iklan/${listing.id}`} className="item">
      <div className={`pic songket ${tone}`}>
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            width={600}
            height={630}
            className="pic-img"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <span style={{ fontSize: 64 }}>🖼️</span>
        )}
        {baru && <span className="baru">BARU</span>}
        {listing.is_sold && <span className="sold">DIJUAL</span>}
        <span className="ribbon">RM{Number(listing.price).toFixed(0)}</span>
      </div>
      <div className="ibody">
        <h3>{listing.title}</h3>
        <div className="meta">
          <span>
            <b>{kodKolej(listing.college)}</b> · {listing.condition}
          </span>
          <span>{listing.category}</span>
        </div>
      </div>
    </Link>
  );
}
