import { NextRequest, NextResponse } from "next/server";
import { authConfig } from "../../../../lib/auth";
import { createSession, verifyGrant } from "../../../../lib/auth-crypto";

export async function POST(request: NextRequest) {
  const config = authConfig();
  if (!config) return new Response("DevOrbit sign-in is unavailable in this environment.", { status: 503 });
  const verifier = request.cookies.get(config.verifierCookie)?.value;
  const type = request.headers.get("content-type")?.split(";")[0];
  if (type !== "application/x-www-form-urlencoded") return new Response(null, { status: 415 });
  const body = await request.text();
  if (body.length > 6000) return new Response(null, { status: 413 });
  const grant = new URLSearchParams(body).get("grant");
  const verified = grant && verifier
    ? verifyGrant(grant, verifier, config.verificationKey, config.devOrbitOrigin, config.buildOrigin)
    : null;
  const destination = verified ? "/workspace" : "/workspace?error=signin";
  const response = NextResponse.redirect(new URL(destination, config.buildOrigin), {
    status: 303, headers: { "Cache-Control": "no-store" },
  });
  // An unrelated or expired callback must not consume the current browser's attempt.
  if (verified) {
    response.cookies.set(config.verifierCookie, "", { ...config.cookieOptions, maxAge: 0 });
    response.cookies.set(config.sessionCookie, createSession(verified.user, verified.expiresAt, config.sessionSecret), {
      ...config.cookieOptions, expires: new Date(verified.expiresAt * 1000),
    });
  }
  return response;
}
