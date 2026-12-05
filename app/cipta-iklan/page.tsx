"use client";

import ListingForm from "@/components/listing-form";

export default function CiptaIklanPage() {
  return (
    <div className="wrap sec" style={{ paddingTop: 32 }}>
      <div className="panel" style={{ maxWidth: 560, margin: "0 auto" }}>
        <p className="kick" style={{ fontSize: 18 }}>Jual barang</p>
        <h1 style={{ fontSize: 36, color: "var(--head)", marginBottom: 24 }}>
          Cipta Iklan
        </h1>
        <ListingForm
          nilaiAwal={{
            title: "",
            description: "",
            price: "",
            category: "Buku",
            college: "Kolej Aminuddin Baki (KAB)",
            condition: "Baik",
            whatsapp: "",
            image_url: null,
          }}
          labelHantar="Terbitkan Iklan"
          selepasHantar="/senarai-saya?berjaya=cipta"
        />
      </div>
    </div>
  );
}
