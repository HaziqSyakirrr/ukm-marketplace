"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import {
  KATEGORI,
  KOLEJ,
  KEADAAN,
  sahkanWhatsApp,
} from "@/lib/constants";

export interface ListingNilai {
  id?: string;
  title: string;
  description: string | null;
  price: string;
  category: string;
  college: string;
  condition: string;
  whatsapp: string;
  image_url: string | null;
}

interface Props {
  nilaiAwal: ListingNilai;
  labelHantar: string;
  /** URL untuk redirect selepas simpan berjaya */
  selepasHantar: string;
}

export default function ListingForm({
  nilaiAwal,
  labelHantar,
  selepasHantar,
}: Props) {
  const router = useRouter();
  const [memuatkan, setMemuatkan] = useState(false);
  const [ralat, setRalat] = useState<string | null>(null);

  const [title, setTitle] = useState(nilaiAwal.title);
  const [description, setDescription] = useState(nilaiAwal.description ?? "");
  const [price, setPrice] = useState(nilaiAwal.price);
  const [category, setCategory] = useState(nilaiAwal.category);
  const [college, setCollege] = useState(nilaiAwal.college);
  const [condition, setCondition] = useState(nilaiAwal.condition);
  const [whatsapp, setWhatsapp] = useState(nilaiAwal.whatsapp);
  const [imageUrl, setImageUrl] = useState(nilaiAwal.image_url);
  const [fail, setFail] = useState<File | null>(null);
  const [buangGambar, setBuangGambar] = useState(false);

  async function muatNaikGambar(user: { id: string }): Promise<string | null> {
    const supabase = createClient();
    const ext = fail!.name.split(".").pop() ?? "jpg";
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("listings")
      .upload(path, fail!);
    if (uploadError) {
      throw new Error(`Gagal muat naik gambar: ${uploadError.message}`);
    }
    const { data } = supabase.storage.from("listings").getPublicUrl(path);
    return data.publicUrl;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRalat(null);

    const ralatWa = sahkanWhatsApp(whatsapp);
    if (ralatWa) {
      setRalat(ralatWa);
      return;
    }
    if (!price || Number(price) < 0) {
      setRalat("Masukkan harga yang sah dalam RM.");
      return;
    }

    setMemuatkan(true);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setRalat("Sila log masuk dahulu.");
        return;
      }

      const image_url = fail
        ? await muatNaikGambar(user)
        : buangGambar
          ? null
          : imageUrl;

      if (nilaiAwal.id) {
        const { error } = await supabase
          .from("listings")
          .update({
            title,
            description: description || null,
            price: Number(price),
            category,
            college,
            condition,
            whatsapp: whatsapp.replace(/\D/g, ""),
            image_url,
          })
          .eq("id", nilaiAwal.id);
        if (error) throw new Error(`Gagal mengemas kini iklan: ${error.message}`);
      } else {
        const { error } = await supabase.from("listings").insert({
          user_id: user.id,
          title,
          description: description || null,
          price: Number(price),
          category,
          college,
          condition,
          whatsapp: whatsapp.replace(/\D/g, ""),
          image_url,
        });
        if (error) throw new Error(`Gagal mencipta iklan: ${error.message}`);
      }

      router.push(selepasHantar);
      router.refresh();
    } catch (err) {
      setRalat(err instanceof Error ? err.message : "Ralat tidak diketahui.");
    } finally {
      setMemuatkan(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label className="field">
        <span>Gambar</span>
        {imageUrl && !fail && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Gambar semasa"
              style={{
                width: 88,
                height: 88,
                objectFit: "cover",
                border: "2px solid var(--g1)",
              }}
            />
            {!buangGambar ? (
              <button
                type="button"
                onClick={() => setBuangGambar(true)}
                className="btn line sm"
                style={{ color: "var(--m1)" }}
              >
                Buang gambar
              </button>
            ) : (
              <span className="hint">Gambar akan dibuang — pilih fail baharu untuk menggantikan.</span>
            )}
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setFail(e.target.files?.[0] ?? null);
            if (e.target.files?.[0]) setBuangGambar(false);
          }}
        />
        <p className="hint">
          Pilih fail baharu untuk menggantikan gambar semasa (jika ada).
        </p>
      </label>

      <label className="field">
        <span>Tajuk *</span>
        <input
          required
          minLength={3}
          maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Buku Kejuruteraan Elektrik"
        />
      </label>

      <label className="field">
        <span>Harga (RM) *</span>
        <input
          required
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="25.00"
        />
      </label>

      <label className="field">
        <span>Kategori *</span>
        <select required value={category} onChange={(e) => setCategory(e.target.value)}>
          {KATEGORI.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Kolej *</span>
        <select required value={college} onChange={(e) => setCollege(e.target.value)}>
          {KOLEJ.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Keadaan *</span>
        <select required value={condition} onChange={(e) => setCondition(e.target.value)}>
          {KEADAAN.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Nombor WhatsApp *</span>
        <input
          required
          type="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="Contoh: 0123456789"
        />
        <p className="hint">
          Format Malaysia: mula dengan 01, cth. 0123456789 atau 011-1234 5678.
        </p>
      </label>

      <label className="field">
        <span>Penerangan</span>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Huraikan barang anda..."
        />
      </label>

      {ralat && <p className="err" style={{ marginBottom: 14 }}>{ralat}</p>}

      <button
        type="submit"
        disabled={memuatkan}
        className="btn gold"
        style={{ width: "100%", minHeight: 52 }}
      >
        {memuatkan ? "Menyimpan..." : labelHantar}
      </button>
    </form>
  );
}
