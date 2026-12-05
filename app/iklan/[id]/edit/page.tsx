import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import ListingForm from "@/components/listing-form";

export const dynamic = "force-dynamic";

export default async function EditIklanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/masuk?selepas=/iklan/${id}/edit`);
  }

  const { data: listing } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (!listing) notFound();

  // Semakan pemilik di sisi pelayan; RLS turut menghalang kemaskini oleh bukan pemilik
  if (listing.user_id !== user!.id) {
    return (
      <div className="wrap sec" style={{ textAlign: "center" }}>
        <div className="panel" style={{ maxWidth: 480, margin: "0 auto" }}>
          <p style={{ fontSize: 42, margin: 0 }}>🔒</p>
          <h1 style={{ fontSize: 30, color: "var(--head)", margin: "12px 0 8px" }}>
            Akses ditolak
          </h1>
          <p style={{ color: "var(--soft)", margin: "0 0 20px" }}>
            Anda tidak dibenarkan mengedit iklan ini.
          </p>
          <Link href="/senarai-saya" className="btn red">
            Kembali ke Senarai saya
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap sec" style={{ paddingTop: 32 }}>
      <Link href="/senarai-saya" className="note" style={{ display: "inline-block", textDecoration: "none", marginBottom: 16 }}>
        ← Kembali ke Senarai saya
      </Link>
      <div className="panel" style={{ maxWidth: 560, margin: "0 auto" }}>
        <p className="kick" style={{ fontSize: 18 }}>Kemas kini</p>
        <h1 style={{ fontSize: 36, color: "var(--head)", marginBottom: 24 }}>
          Edit Iklan
        </h1>
        <ListingForm
          nilaiAwal={{
            id: listing.id,
            title: listing.title,
            description: listing.description,
            price: String(listing.price),
            category: listing.category,
            college: listing.college,
            condition: listing.condition,
            whatsapp: listing.whatsapp,
            image_url: listing.image_url,
          }}
          labelHantar="Simpan Perubahan"
          selepasHantar="/senarai-saya?berjaya=edit"
        />
      </div>
    </div>
  );
}
