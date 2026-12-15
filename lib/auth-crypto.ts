import { createHash, createHmac, timingSafeEqual, verify, type KeyObject } from "node:crypto";

export type BuildUser = { id: string; displayName: string };
type Claims = { sub: string; name: string; exp: number };

export function challengeFor(verifier: string) {
  return createHash("sha256").update(verifier).digest("base64url");
}

function parts(value: string) {
  const match = /^([\w-]{1,4096})\.([\w-]{1,128})$/.exec(value);
  return match ? { payload: match[1], signature: Buffer.from(match[2], "base64url") } : null;
}

function claimsFrom(payload: string, now: number): (Claims & Record<string, unknown>) | null {
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (typeof data?.sub !== "string" || !data.sub || data.sub.length > 128 ||
      typeof data.name !== "string" || !data.name || data.name.length > 200 ||
      !Number.isSafeInteger(data.exp) || data.exp <= now) return null;
    return data;
  } catch {
    return null;
  }
}

export function verifyGrant(
  value: string, verifier: string, key: KeyObject, issuer: string, audience: string,
  now = Math.floor(Date.now() / 1000),
) {
  const grant = parts(value);
  if (!grant || !/^[\w-]{43}$/.test(verifier) ||
      !verify(null, Buffer.from(grant.payload), key, grant.signature)) return null;
  const claims = claimsFrom(grant.payload, now);
  if (!claims || claims.iss !== issuer || claims.aud !== audience ||
      claims.challenge !== challengeFor(verifier) || claims.exp > now + 60 ||
      typeof claims.sessionExp !== "number" || !Number.isSafeInteger(claims.sessionExp) ||
      claims.sessionExp <= now) return null;
  return {
    user: { id: claims.sub, displayName: claims.name },
    expiresAt: Math.min(claims.sessionExp, now + 15 * 60),
  };
}

function signSession(payload: string, secret: Buffer) {
  return createHmac("sha256", secret).update(payload).digest();
}

export function createSession(user: BuildUser, expiresAt: number, secret: Buffer) {
  const payload = Buffer.from(JSON.stringify({ sub: user.id, name: user.displayName, exp: expiresAt })).toString("base64url");
  return `${payload}.${signSession(payload, secret).toString("base64url")}`;
}

export function readSession(value: string, secret: Buffer, now = Math.floor(Date.now() / 1000)): BuildUser | null {
  const session = parts(value);
  if (!session) return null;
  const expected = signSession(session.payload, secret);
  if (session.signature.length !== expected.length || !timingSafeEqual(session.signature, expected)) return null;
  const claims = claimsFrom(session.payload, now);
  return claims ? { id: claims.sub, displayName: claims.name } : null;
}
