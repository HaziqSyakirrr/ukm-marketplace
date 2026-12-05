export const KATEGORI = [
  "Buku",
  "Elektrik",
  "Perabot",
  "Pakaian",
  "Lain-lain",
] as const;

// Emoji untuk cip kategori pada laman utama
export const KATEGORI_EMOJI: Record<string, string> = {
  Buku: "📚",
  Elektrik: "🔌",
  Perabot: "🪑",
  Pakaian: "👕",
  "Lain-lain": "📦",
};

export const KOLEJ = [
  "Kolej Aminuddin Baki (KAB)",
  "Kolej Burhanuddin Helmi (KBH)",
  "Kolej Dato' Onn (KDO)",
  "Kolej Ibrahim Yaacob (KIY)",
  "Kolej Ibu Zain (KIZ)",
  "Kolej Keris Mas (KKM)",
  "Kolej Pendeta Za'ba (KPZ)",
  "Kolej Rahim Kajai (KRK)",
  "Kolej Tun Hussein Onn (KTHO)",
  "Kolej Ungku Omar (KUO)",
] as const;

export const KEADAAN = [
  "Baru",
  "Seperti baru",
  "Baik",
  "Lama",
] as const;

export const WA_MESSAGE = (title: string, price: string | number) =>
  `Hai! Saya berminat dengan iklan "${title}" (RM${price}) di UKM Marketplace. Masih ada?`;

/**
 * Sahkan nombor WhatsApp Malaysia, cth. 0123456789, 011-12345678, +60123456789.
 * Kembalikan null jika sah, atau mesej ralat dalam BM jika tidak.
 */
export function sahkanWhatsApp(nombor: string): string | null {
  const bersih = nombor.replace(/[\s.-]/g, "");
  if (!bersih) return "Nombor WhatsApp diperlukan.";
  if (!/^(\+?6?01)[0-9]{8,9}$/.test(bersih)) {
    return "Format nombor WhatsApp tidak sah. Contoh yang betul: 0123456789 (bermula dengan 01, 10–11 digit).";
  }
  return null;
}

/** Tukar kepada format antarabangsa untuk wa.me, cth. 0123456789 -> 60123456789 */
export function formatWaMe(nombor: string): string {
  const bersih = nombor.replace(/\D/g, "");
  if (bersih.startsWith("60")) return bersih;
  return "60" + bersih.replace(/^0/, "");
}
