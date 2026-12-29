import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { readAuthConfig, displayName } from "./auth-config";

export const authConfig = readAuthConfig;
export async function authClient() {
  const config = authConfig();
  if (!config) return null;
  const jar = await cookies();
  return createServerClient(config.url, config.key, {
    cookieOptions: { name: "build-auth", path: "/", sameSite: "lax", secure: config.origin.startsWith("https:"), httpOnly: true },
    cookies: {
      getAll: () => jar.getAll(),
      setAll(items) {
        try { for (const { name, value, options } of items) jar.set(name, value, options); }
        catch { /* The workspace proxy handles writes while rendering Server Components. */ }
      },
    },
  });
}

export async function currentUser() {
  try {
    const client = await authClient();
    if (!client) return null;
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return null;
    return { id: data.user.id, displayName: displayName(data.user.user_metadata?.display_name) };
  } catch { return null; }
}
