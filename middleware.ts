import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Middleware: segarkan token sesi (cookies) dan lindungi laman yang
// memerlukan login (cipta iklan, senarai saya).
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Jangan buat getUser() pada laluan statik
  if (
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.startsWith("/images")
  ) {
    return response;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Laman awam (utama, carian, /iklan/[id]) terbuka kepada semua.
  // Edit iklan (/iklan/[id]/edit) dilindungi di sini DAN di halaman itu sendiri.
  const isProtected =
    request.nextUrl.pathname.startsWith("/cipta-iklan") ||
    request.nextUrl.pathname.startsWith("/senarai-saya") ||
    request.nextUrl.pathname.endsWith("/edit");

  if (isProtected && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/masuk";
    url.searchParams.set("selepas", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
