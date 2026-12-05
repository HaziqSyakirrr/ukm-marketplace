import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { createClient } from "@/lib/supabase-server";
import LogoutButton from "@/components/logout-button";
import ThemeToggle from "@/components/theme-toggle";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Pasar Siswa UKM",
  description: "Marketplace barang terpakai untuk warga Universiti Kebangsaan Malaysia",
};

/* Skrip awal: tetapkan tema dari localStorage (gelap secara asal)
   SEBELUM cat pertama supaya tiada kilat putih. */
const temaAwal = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem("pst-theme")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}})();`;

/* Logo gerbang (dari reka rujukan) */
function LogoGerbang() {
  return (
    <svg width="36" height="40" viewBox="0 0 36 40" aria-hidden="true">
      <path d="M2 39V18a16 16 0 0 1 32 0v21Z" fill="#c8102e" />
      <path d="M6 39V18.5a12 12 0 0 1 24 0V39" fill="none" stroke="#ffc72c" />
      <path d="M18 16 24 22 18 28 12 22Z" fill="#ffc72c" />
    </svg>
  );
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="ms" className={`${cormorant.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaAwal }} />
      </head>
      <body>
        <div className="top">
          Khas untuk warga <b>Universiti Kebangsaan Malaysia</b>, Bangi
        </div>

        <header className="site">
          <nav className="wrap nav" aria-label="Utama">
            <Link className="logo" href="/">
              <LogoGerbang />
              <span>
                Pasar Siswa UKM
                <small>Barang terpakai warga kampus</small>
              </span>
            </Link>
            <div className="links">
              <Link href="/?x=kategori">Kategori</Link>
              <Link href="/?x=terkini">Terkini</Link>
              <Link href="/senarai-saya">Senarai saya</Link>
            </div>
            <ThemeToggle />
            {user ? (
              <>
                <span
                  className="desk"
                  style={{
                    maxWidth: 150,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 13,
                    color: "var(--soft)",
                  }}
                  title={user.email ?? ""}
                >
                  {user.email}
                </span>
                <LogoutButton />
              </>
            ) : (
              <Link
                className="btn line desk"
                href="/masuk"
                style={{ color: "var(--head)" }}
              >
                Log masuk
              </Link>
            )}
            <Link className="btn gold" href="/cipta-iklan">
              Jual barang
            </Link>
          </nav>
        </header>

        <main>{children}</main>

        {/* Jalur jual */}
        <section className="sell songket">
          <div className="wrap sec">
            <h2>Ada barang yang tak terpakai?</h2>
            <p>
              Rak, kipas dan buku semester lepas boleh jadi duit poket minggu
              ini.
            </p>
            <Link className="btn gold" href="/cipta-iklan">
              Senaraikan barang anda
            </Link>
          </div>
        </section>

        <footer className="site">
          <div className="wrap fgrid">
            <div>
              <h2>Pasar Siswa UKM</h2>
              <p style={{ maxWidth: "30em", margin: "10px 0 0" }}>
                Pasar barang terpakai untuk warga Universiti Kebangsaan
                Malaysia. Kitar semula barang, jimat duit, eratkan silaturahim.
              </p>
            </div>
            <div>
              <h3>Terokai</h3>
              <ul>
                <li>
                  <Link href="/?x=kategori">Kategori</Link>
                </li>
                <li>
                  <Link href="/">Barang terkini</Link>
                </li>
                <li>
                  <Link href="/cipta-iklan">Jual barang</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Akaun</h3>
              <ul>
                <li>
                  <Link href="/masuk">Log masuk / Daftar</Link>
                </li>
                <li>
                  <Link href="/senarai-saya">Senarai saya</Link>
                </li>
                <li>
                  <Link href="/cipta-iklan">Cipta iklan</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap made">
            <b>Dibuat oleh pelajar UKM, untuk pelajar UKM</b>
            <span>© 2026 Pasar Siswa UKM</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
