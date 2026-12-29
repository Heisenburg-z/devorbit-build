import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { readAuthConfig } from "./lib/auth-config";

export async function proxy(request: NextRequest) {
  const config = readAuthConfig();
  let response = NextResponse.next({ request });
  if (config) {
    const client = createServerClient(config.url, config.key, {
      cookieOptions: { name: "build-auth", path: "/", sameSite: "lax", secure: config.origin.startsWith("https:"), httpOnly: true },
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(items) {
          for (const { name, value } of items) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of items) response.cookies.set(name, value, options);
        },
      },
    });
    // Refresh the session before the Server Component reads the cookies.
    // The workspace additionally verifies the user against the Auth server.
    try { await client.auth.getClaims(); } catch { /* Auth is unavailable; page remains signed out. */ }
  }
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

export const config = { matcher: ["/workspace/:path*", "/auth/:path*"] };
