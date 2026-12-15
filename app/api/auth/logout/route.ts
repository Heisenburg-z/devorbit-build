import { NextResponse } from "next/server";
import { authConfig } from "../../../../lib/auth";

export function POST(request: Request) {
  const config = authConfig();
  if (!config || request.headers.get("origin") !== config.buildOrigin) return new Response(null, { status: 403 });
  const response = NextResponse.redirect(new URL("/", config.buildOrigin), {
    status: 303, headers: { "Cache-Control": "no-store" },
  });
  response.cookies.set(config.sessionCookie, "", { ...config.cookieOptions, maxAge: 0 });
  return response;
}
