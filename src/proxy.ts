import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PUBLIC_PREFIXES = [
  "/welcome",
  "/language",
  "/role",
  "/login",
  "/privacy",
  "/terms",
  "/dev",
  "/_next",
  "/favicon",
  "/icons",
];
const CUSTOMER_PROTECTED = ["/activity", "/account", "/review"];
const WORKER_ONLY_TABS = [
  "/worker/dashboard",
  "/worker/profile",
  "/worker/reviews",
  "/worker/share",
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const langCookie = request.cookies.get("mm_lang")?.value;
  if (!langCookie && pathname === "/") {
    return NextResponse.redirect(new URL("/welcome", request.url));
  }

  if (CUSTOMER_PROTECTED.some((p) => pathname.startsWith(p))) {
    if (!user) return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname.startsWith("/worker")) {
    if (!user) return NextResponse.redirect(new URL("/login", request.url));
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    if (profile?.role !== "worker") {
      return NextResponse.redirect(new URL("/role", request.url));
    }

    if (WORKER_ONLY_TABS.some((p) => pathname.startsWith(p))) {
      const { data: wp } = await supabase
        .from("worker_profiles")
        .select("status")
        .eq("user_id", user.id)
        .maybeSingle();
      if (!wp || !["approved", "recheck"].includes(wp.status)) {
        return NextResponse.redirect(new URL("/worker/status", request.url));
      }
    }
  }

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!user) return NextResponse.redirect(new URL("/admin/login", request.url));
    const { data: adm } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (!adm) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icons|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};