"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import ItemCard from "@/components/item-card";
import type { Listing } from "@/components/listing-card-old";

function Kandungan() {
  const searchParams = useSearchParams();
  const berjaya = searchParams.get("berjaya");

  const [listings, setListings] = useState<Listing[] | null>(null);
  const [idDalamProses, setIdDalamProses] = useState<string | null>(null);

  const muat = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setListings([]);
      return;
    }
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setListings(data ?? []);
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  async function tandaDijual(id: string, sekarang: boolean) {
    setIdDalamProses(id);
    const supabase = createClient();
    await supabase.from("listings").update({ is_sold: sekarang }).eq("id", id);
    await muat();
    setIdDalamProses(null);
  }

  async function padam(id: string) {
    if (!confirm("Padam iklan ini secara kekal?")) return;
    setIdDalamProses(id);
    const supabase = createClient();
    await supabase.from("listings").delete().eq("id", id);
    await muat();
    setIdDalamProses(null);
  }

  return (
    <div className="wrap sec" style={{ paddingTop: 32 }}>
      <p className="kick" style={{ fontSize: 18 }}>Akaun anda</p>
      <h1 style={{ fontSize: 40, color: "var(--head)", marginBottom: 24 }}>
        Senarai Saya
      </h1>

      {berjaya && (
        <div className="ok">
          {berjaya === "edit"
            ? "Iklan berjaya dikemas kini! ✓"
            : "Iklan berjaya diterbitkan! ✓"}
        </div>
      )}

      {listings === null ? (
        <p style={{ color: "var(--soft)" }}>Memuatkan...</p>
      ) : listings.length === 0 ? (
        <div className="empty" style={{ textAlign: "center", padding: "56px 24px" }}>
          <p style={{ fontSize: 42, margin: "0 0 8px" }}>📭</p>
          <p style={{ margin: "0 0 18px" }}>Anda belum ada iklan.</p>
          <Link href="/cipta-iklan" className="btn gold">
            + Cipta iklan
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: 20,
          }}
        >
          {listings.map((l, i) => (
            <div key={l.id} style={{ display: "grid", gap: 10 }}>
              <ItemCard listing={l} tone={i % 2 ? "t2" : ""} />
              <div style={{ display: "flex", gap: 8 }}>
                <Link
                  href={`/iklan/${l.id}/edit`}
                  className="btn line sm"
                  style={{ flex: 1, color: "var(--head)" }}
                >
                  Edit
                </Link>
                {l.is_sold ? (
                  <button
                    onClick={() => tandaDijual(l.id, false)}
                    disabled={idDalamProses === l.id}
                    className="btn line sm"
                    style={{ flex: 1, color: "var(--soft)" }}
                  >
                    Belum dijual
                  </button>
                ) : (
                  <button
                    onClick={() => tandaDijual(l.id, true)}
                    disabled={idDalamProses === l.id}
                    className="btn blue sm"
                    style={{ flex: 1 }}
                  >
                    Sudah dijual
                  </button>
                )}
                <button
                  onClick={() => padam(l.id)}
                  disabled={idDalamProses === l.id}
                  className="btn line sm"
                  style={{ flex: 1, color: "var(--m1)" }}
                >
                  Padam
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SenaraiSayaPage() {
  return (
    <Suspense>
      <Kandungan />
    </Suspense>
  );
}
