"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [tema, setTema] = useState<"gelap" | "cerah">("gelap");

  // Selaraskan dengan <html data-theme> yang ditetapkan oleh skrip awal
  useEffect(() => {
    setTema(
      document.documentElement.dataset.theme === "light" ? "cerah" : "gelap",
    );
  }, []);

  function tukar() {
    const baru = tema === "gelap" ? "light" : "dark";
    document.documentElement.dataset.theme = baru;
    try {
      localStorage.setItem("pst-theme", baru);
    } catch {}
    setTema(baru === "light" ? "cerah" : "gelap");
  }

  return (
    <button className="tog" onClick={tukar} aria-label="Tukar mod terang atau gelap">
      {/* matahari (dipaparkan dalam mod gelap) / bulan (mod cerah) */}
      <svg
        className="sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        style={{ display: tema === "gelap" ? "block" : "none" }}
      >
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
      <svg
        className="moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        style={{ display: tema === "cerah" ? "block" : "none" }}
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
