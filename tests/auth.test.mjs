import assert from "node:assert/strict";
import { test } from "node:test";
import { readAuthConfig, authMode, emailFrom, passwordFrom, confirmationType, confirmationToken, displayName } from "../lib/auth-config.ts";
const valid = { BUILD_ORIGIN: "https://build.example.com", NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_fixture" };
test("Build is standalone and legacy configuration cannot enable it", () => {
  assert.equal(readAuthConfig({ DEVORBIT_ORIGIN: "https://devorbit.example", BUILD_SESSION_SECRET: "old" }), null);
  assert.deepEqual(readAuthConfig(valid), { origin: valid.BUILD_ORIGIN, url: valid.NEXT_PUBLIC_SUPABASE_URL, key: valid.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY });
});
test("rejects unsafe origins and privileged keys", () => {
  for (const env of [{ ...valid, BUILD_ORIGIN:"http://build.example.com" }, { ...valid, BUILD_ORIGIN:"https://build.example.com/extra" }, { ...valid, NEXT_PUBLIC_SUPABASE_URL:"https://user:pass@example.com" }, { ...valid, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"sb_secret_no" }]) assert.equal(readAuthConfig(env), null);
  assert.ok(readAuthConfig({ ...valid, BUILD_ORIGIN:"http://localhost:3000", NEXT_PUBLIC_SUPABASE_URL:"http://127.0.0.1:54321" }));
});
test("validates bounded email and password inputs and preserves exact password", () => {
  assert.equal(emailFrom("  developer@example.test  "), "developer@example.test");
  assert.equal(emailFrom("broken"), null); assert.equal(emailFrom(new Blob()), null);
  assert.equal(passwordFrom("short", true), null); assert.equal(passwordFrom(" xlongpassword ", true), " xlongpassword ");
  assert.equal(passwordFrom("x".repeat(129)), null); assert.equal(passwordFrom("short"), "short");
});
test("only recognized modes and one-time token types are accepted", () => {
  assert.equal(authMode(["register"]), "signin"); assert.equal(authMode("register"), "register");
  assert.equal(confirmationType("signup"), "email"); assert.equal(confirmationType("recovery"), "recovery"); assert.equal(confirmationType("invite"), null);
  assert.equal(confirmationToken("<img>"), null); assert.equal(confirmationToken("a".repeat(64)), "a".repeat(64));
  assert.equal(displayName("  Test developer  "), "Test developer"); assert.equal(displayName(NaN), "developer");
});
