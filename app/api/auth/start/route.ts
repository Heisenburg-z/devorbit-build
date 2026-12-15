import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { authConfig } from "../../../../lib/auth";
import { challengeFor } from "../../../../lib/auth-crypto";

export function GET() {
  const config = authConfig();
  if (!config) return new Response("DevOrbit sign-in is unavailable in this environment.", { status: 503 });
  const verifier = randomBytes(32).toString("base64url");
  const destination = new URL("/auth/build/start", config.devOrbitOrigin);
  destination.searchParams.set("challenge", challengeFor(verifier));
  const response = NextResponse.redirect(destination, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(config.verifierCookie, verifier, { ...config.cookieOptions, maxAge: 600 });
  return response;
}
