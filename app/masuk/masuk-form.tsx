"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";

const DOMAIN = "@siswa.ukm.edu.my";

type Mod = "masuk" | "daftar";

export default function MasukForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selepas = searchParams.get("selepas");

  const [mod, setMod] = useState<Mod>("masuk");
  const [email, setEmail] = useState("");
  const [kataLaluan, setKataLaluan] = useState("");
  const [ralat, setRalat] = useState<string | null>(null);
  const [nota, setNota] = useState<string | null>(null);
  const [memuatkan, setMemuatkan] = useState(false);

  function sahkanEmail(): boolean {
    if (!email.toLowerCase().endsWith(DOMAIN)) {
      setRalat("Hanya e-mel @siswa.ukm.edu.my dibenarkan.");
      return false;
    }
    return true;
  }

  function redirectSelepasBerjaya() {
    const tujuan = selepas && selepas.startsWith("/") ? selepas : "/";
    router.push(tujuan);
    router.refresh();
  }

  async function logMasukKataLaluan(e: React.FormEvent) {
    e.preventDefault();
    setRalat(null);
    setNota(null);
    if (!sahkanEmail()) return;
    setMemuatkan(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: kataLaluan,
    });

    setMemuatkan(false);
    if (error) {
      setRalat(
        error.message === "Invalid login credentials"
          ? "E-mel atau kata laluan tidak sah."
          : error.message,
      );
      return;
    }
    redirectSelepasBerjaya();
  }

  async function daftar(e: React.FormEvent) {
    e.preventDefault();
    setRalat(null);
    setNota(null);
    if (!sahkanEmail()) return;
    if (kataLaluan.length < 8) {
      setRalat("Kata laluan mesti sekurang-kurangnya 8 aksara.");
      return;
    }
    setMemuatkan(true);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password: kataLaluan,
    });

    setMemuatkan(false);
    if (error) {
      setRalat(error.message);
      return;
    }
    if (data.session) {
      redirectSelepasBerjaya();
    } else {
      setNota(
        "Pendaftaran berjaya. Semak e-mel anda untuk pengesahan jika perlu, kemudian log masuk.",
      );
    }
  }

  async function hantarPautanAjaib(e: React.FormEvent) {
    e.preventDefault();
    setRalat(null);
    setNota(null);
    if (!sahkanEmail()) return;
    setMemuatkan(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setMemuatkan(false);
    if (error) {
      setRalat(error.message);
      return;
    }
    setNota(
      `Pautan ajaib telah dihantar ke ${email}. Sila semak kotak masuk anda dan klik pautan untuk masuk.`,
    );
  }

  return (
    <div className="wrap sec" style={{ paddingTop: 40 }}>
      <div className="panel" style={{ maxWidth: 460, margin: "0 auto" }}>
        <p className="kick" style={{ fontSize: 18 }}>
          Warga UKM sahaja
        </p>
        <h1 style={{ fontSize: 40, color: "var(--head)", marginBottom: 8 }}>
          {mod === "masuk" ? "Log Masuk" : "Daftar"}
        </h1>
        <p style={{ color: "var(--soft)", fontSize: 15, margin: "0 0 22px" }}>
          Gunakan e-mel pelajar UKM anda ({DOMAIN}). Pilih log masuk dengan
          kata laluan, daftar akaun baharu, atau minta pautan ajaib.
        </p>

        {/* Toggle Daftar / Log masuk */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            border: "1px solid var(--line)",
            marginBottom: 22,
          }}
        >
          <button
            onClick={() => {
              setMod("masuk");
              setRalat(null);
              setNota(null);
            }}
            style={{
              padding: "12px 0",
              border: "none",
              fontWeight: 500,
              background: mod === "masuk" ? "var(--m1)" : "transparent",
              color: mod === "masuk" ? "var(--cr)" : "var(--soft)",
            }}
          >
            Log masuk
          </button>
          <button
            onClick={() => {
              setMod("daftar");
              setRalat(null);
              setNota(null);
            }}
            style={{
              padding: "12px 0",
              border: "none",
              borderLeft: "1px solid var(--line)",
              fontWeight: 500,
              background: mod === "daftar" ? "var(--m1)" : "transparent",
              color: mod === "daftar" ? "var(--cr)" : "var(--soft)",
            }}
          >
            Daftar
          </button>
        </div>

        {mod === "daftar" ? (
          <form onSubmit={daftar}>
            <label className="field">
              <span>E-mel UKM *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`nama${DOMAIN}`}
              />
            </label>
            <label className="field">
              <span>Kata laluan *</span>
              <input
                type="password"
                required
                minLength={8}
                value={kataLaluan}
                onChange={(e) => setKataLaluan(e.target.value)}
                placeholder="Min. 8 aksara"
              />
            </label>
            {ralat && <p className="err" style={{ marginBottom: 14 }}>{ralat}</p>}
            {nota && <div className="ok">{nota}</div>}
            <button
              type="submit"
              disabled={memuatkan}
              className="btn gold"
              style={{ width: "100%", minHeight: 50 }}
            >
              {memuatkan ? "Mendaftar..." : "Daftar"}
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={logMasukKataLaluan}>
              <label className="field">
                <span>E-mel UKM *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={`nama${DOMAIN}`}
                />
              </label>
              <label className="field">
                <span>Kata laluan *</span>
                <input
                  type="password"
                  required
                  value={kataLaluan}
                  onChange={(e) => setKataLaluan(e.target.value)}
                  placeholder="Kata laluan anda"
                />
              </label>
              {ralat && <p className="err" style={{ marginBottom: 14 }}>{ralat}</p>}
              <button
                type="submit"
                disabled={memuatkan}
                className="btn gold"
                style={{ width: "100%", minHeight: 50 }}
              >
                {memuatkan ? "Memproses..." : "Log masuk"}
              </button>
            </form>

            <div className="divider">atau</div>

            <form onSubmit={hantarPautanAjaib}>
              <button
                type="submit"
                disabled={memuatkan}
                className="btn line"
                style={{ width: "100%", color: "var(--head)" }}
              >
                Hantar pautan ajaib tanpa kata laluan
              </button>
            </form>
            {nota && !ralat && <div className="ok" style={{ marginTop: 16 }}>{nota}</div>}
          </>
        )}
      </div>
    </div>
  );
}
