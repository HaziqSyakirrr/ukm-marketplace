import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import { WA_MESSAGE, formatWaMe } from "@/lib/constants";
import WhatsAppButton from "@/components/whatsapp-button";

export const dynamic = "force-dynamic";

export default async function IklanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: listing } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (!listing) notFound();

  const waNumber = formatWaMe(listing.whatsapp);
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    WA_MESSAGE(listing.title, listing.price),
  )}`;

  const kolejSingkat =
    listing.college.match(/\(([^)]+)\)/)?.[1] ?? listing.college;
  const umurJam =
    (Date.now() - new Date(listing.created_at).getTime()) / 36e5;
  const baru = umurJam < 48 && !listing.is_sold;

  return (
    <div className="wrap sec" style={{ paddingTop: 24 }}>
      <Link
        href="/"
        className="note"
        style={{ display: "inline-block", marginBottom: 20, textDecoration: "none" }}
      >
        ← Kembali ke Pasar
      </Link>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
          alignItems: "start",
        }}
      >
        {/* Gambar besar dalam bingkai gerbang emas */}
        <div
          style={{
            border: "4px double var(--g1)",
            padding: 8,
            background: "var(--card)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4/5",
              overflow: "hidden",
              backgroundColor: "var(--bg)",
            }}
          >
            {listing.image_url ? (
              <Image
                src={listing.image_url}
                alt={listing.title}
                fill
                sizes="(max-width: 700px) 100vw, 480px"
                style={{ objectFit: "cover" }}
                priority
              />
            ) : (
              <div
                className="songket"
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 56,
                }}
                aria-hidden="true"
              >
                🖼️
              </div>
            )}
            {baru && <span className="baru">BARU</span>}
            {listing.is_sold && <span className="sold">SUDAH DIJUAL</span>}
            <span className="ribbon" style={{ fontSize: 26 }}>
              RM{Number(listing.price).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Butiran */}
        <div style={{ display: "grid", gap: 20 }}>
          <div>
            <p className="kick" style={{ fontSize: 18 }}>
              {listing.category}
            </p>
            <h1 style={{ fontSize: "clamp(34px, 5vw, 52px)", color: "var(--head)" }}>
              {listing.title}
            </h1>
            <div className="pills" style={{ marginTop: 16 }}>
              <span
                className="pill"
                style={{ pointerEvents: "none" }}
                aria-pressed={false}
              >
                ✨ {listing.condition}
              </span>
              <span
                className="pill"
                style={{
                  pointerEvents: "none",
                  background: "var(--gr)",
                  borderColor: "var(--gr)",
                  color: "var(--cr)",
                }}
                aria-pressed={true}
              >
                🏛️ {listing.college}
              </span>
            </div>
          </div>

          {listing.description && (
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--soft)",
                  }}
                >
                  Penerangan
                </span>
                <div style={{ height: 1, flex: 1, background: "var(--g1)", opacity: 0.6 }} />
              </div>
              <p style={{ whiteSpace: "pre-wrap", color: "var(--ink)" }}>
                {listing.description}
              </p>
            </div>
          )}

          {/* Kad penjual */}
          <div
            className="panel"
            style={{ padding: 20, display: "grid", gap: 12 }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--soft)",
              }}
            >
              Penjual
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                className="ar"
                style={{
                  width: 48,
                  height: 58,
                  borderRadius: "999px 999px 4px 4px",
                  display: "grid",
                  placeItems: "center",
                  background: "var(--m1)",
                  outline: "1px solid rgba(255,214,92,.6)",
                  outlineOffset: -6,
                  color: "var(--g2)",
                }}
                aria-hidden="true"
              >
                <svg style={{ width: 22, height: 22 }}>
                  <use href="#i-jumpa" />
                </svg>
              </span>
              <div style={{ fontSize: 15 }}>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--ink)" }}>
                  Pelajar UKM · {kolejSingkat}
                </p>
                <p style={{ margin: 0, color: "var(--soft)", fontSize: 13 }}>
                  {listing.college}
                </p>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: "var(--soft)" }}>
              Diterbitkan pada{" "}
              {new Date(listing.created_at).toLocaleDateString("ms-MY", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {listing.is_sold ? (
            <div className="empty" style={{ textAlign: "center" }}>
              Item ini sudah dijual
            </div>
          ) : (
            <WhatsAppButton href={waLink} />
          )}
        </div>
      </div>
    </div>
  );
}
