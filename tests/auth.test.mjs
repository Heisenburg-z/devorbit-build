import assert from "node:assert/strict";
import { generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { test } from "node:test";
import { challengeFor, createSession, readSession, verifyGrant } from "../lib/auth-crypto.ts";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const verifier = randomBytes(32).toString("base64url");
const issuer = "https://devorbit.example";
const audience = "https://build.devorbit.example";
const now = 1_900_000_000;
const user = { id: "dev-01", displayName: "Developer One" };

function grant(overrides = {}) {
  const payload = Buffer.from(JSON.stringify({
    iss: issuer, aud: audience, sub: user.id, name: user.displayName,
    exp: now + 45, sessionExp: now + 600, challenge: challengeFor(verifier), ...overrides,
  })).toString("base64url");
  return `${payload}.${sign(null, Buffer.from(payload), privateKey).toString("base64url")}`;
}

test("accepts a current DevOrbit grant for this browser and Build origin", () => {
  assert.deepEqual(verifyGrant(grant(), verifier, publicKey, issuer, audience, now), { user, expiresAt: now + 600 });
});

test("caps the local session at 15 minutes", () => {
  assert.equal(verifyGrant(grant({ sessionExp: now + 3600 }), verifier, publicKey, issuer, audience, now)?.expiresAt, now + 900);
});

test("rejects an expired, misdirected, tampered, or mismatched grant", () => {
  for (const value of [
    grant({ exp: now }), grant({ exp: now + 180 }), grant({ aud: issuer }), grant({ iss: audience }),
    grant({ challenge: challengeFor("another verifier") }), grant({ sessionExp: now }),
    grant().replace(/^[^.]/, "x"), "", "x".repeat(7000),
  ]) assert.equal(verifyGrant(value, verifier, publicKey, issuer, audience, now), null);
  assert.equal(verifyGrant(grant(), randomBytes(32).toString("base64url"), publicKey, issuer, audience, now), null);
});

test("only accepts sessions signed by Build that have not expired", () => {
  const secret = randomBytes(32);
  const session = createSession(user, now + 100, secret);
  assert.deepEqual(readSession(session, secret, now), user);
  assert.equal(readSession(session, secret, now + 100), null);
  assert.equal(readSession(session, randomBytes(32), now), null);
});
