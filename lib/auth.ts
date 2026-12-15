import { createPublicKey } from "node:crypto";
import { cookies } from "next/headers";
import { readSession } from "./auth-crypto.ts";

function getOrigin(raw: string | undefined) {
  if (!raw) return null;
  const url = new URL(raw);
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  if (raw !== url.origin || (url.protocol !== "https:" && !(local && url.protocol === "http:"))) return null;
  return url.origin;
}

export function authConfig() {
  try {
    const buildOrigin = getOrigin(process.env.BUILD_ORIGIN);
    const devOrbitOrigin = getOrigin(process.env.DEVORBIT_ORIGIN);
    const publicKey = process.env.DEVORBIT_BUILD_PUBLIC_KEY;
    const sessionSecret = Buffer.from(process.env.BUILD_SESSION_SECRET ?? "", "base64url");
    if (!buildOrigin || !devOrbitOrigin || buildOrigin === devOrbitOrigin || !publicKey || sessionSecret.length < 32) return null;
    const verificationKey = createPublicKey({ key: Buffer.from(publicKey, "base64url"), format: "der", type: "spki" });
    if (verificationKey.asymmetricKeyType !== "ed25519") return null;
    const secure = buildOrigin.startsWith("https:");
    const prefix = secure ? "__Host-" : "";
    return {
      buildOrigin, devOrbitOrigin, verificationKey, sessionSecret,
      verifierCookie: `${prefix}build_verifier`,
      sessionCookie: `${prefix}build_session`,
      cookieOptions: { httpOnly: true, secure, sameSite: "lax" as const, path: "/" },
    };
  } catch {
    return null;
  }
}

export async function currentUser() {
  const config = authConfig();
  if (!config) return null;
  const value = (await cookies()).get(config.sessionCookie)?.value;
  return value ? readSession(value, config.sessionSecret) : null;
}
