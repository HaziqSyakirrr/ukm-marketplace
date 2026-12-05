"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  return (
    <button
      onClick={async () => {
        const supabaseModule = await import("@/lib/supabase-browser");
        const supabase = supabaseModule.createClient();
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
      }}
      className="desk"
      style={{
        background: "none",
        border: "none",
        padding: 0,
        fontSize: 14,
        color: "var(--soft)",
        textDecoration: "underline",
      }}
    >
      Keluar
    </button>
  );
}
