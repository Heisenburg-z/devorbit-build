# Standalone authentication setup

Use a **separate Supabase Free project** named `devorbit-build`. This is only an authentication backend; keep the existing Next.js frontend and custom domain. Free projects have usage limits and may pause after inactivity. No Hiring accounts, database, passwords, OAuth keys or sessions are copied.

1. Create the project from https://supabase.com/dashboard. Copy the Project URL and **publishable** key (`sb_publishable_…`) from Connect. Never use a secret or service-role key in Build.
2. In Build's Vercel project only, add `BUILD_ORIGIN=https://build.devorbit.co.za`, `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. In local `.env.local`, use `BUILD_ORIGIN=http://localhost:3000`. Use a separate test project for previews/local signup tests; never use actual applicant/customer data.
3. In Supabase Authentication, enable email/password and **Confirm email**, don't enable anonymous sign-ins. Set Site URL to `https://build.devorbit.co.za`, and allow exact `https://build.devorbit.co.za/auth/confirm`. For local/test projects allow `http://localhost:3000/auth/confirm`. Avoid wildcard origins. Set minimum password length to 10 or more.
4. Configure a custom SMTP provider with a verified sender dedicated to Build, e.g. `build@devorbit.co.za` only if that mailbox/alias is approved for sending. Supabase's default SMTP is team-only and won't deliver public sign-up/reset emails. Do not disable confirmation to bypass SMTP. Credentials belong in Supabase Auth settings, not GitHub or Vercel public variables. Confirm provider limits, SPF/DKIM and anti-abuse settings before launch.
5. Edit the confirmation and recovery templates (custom SMTP required). Use a link that points to the Build confirmation page. The confirmation page asks for a deliberate click before exchanging the token, so a scanner visiting a link doesn't automatically sign in.

   Confirmation template link: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email`

   Recovery template link: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`

   Set the minimum password, email rate limits and custom SMTP in the provider dashboard. Enable CAPTCHA for public enrollment only after implementing its client token and testing it; do not simply enable a challenge that the UI does not support.
6. Redeploy Build after adding its variables. Old `DEVORBIT_ORIGIN`, `DEVORBIT_BUILD_PUBLIC_KEY` and `BUILD_SESSION_SECRET` are no longer read by Build; retire those Build-only variables after verification. Do not change Hiring's configuration.

## Verify before public launch

Run `npm run build && npm run test:auth-smoke` for an isolated production-server flow against a fake Auth endpoint. This checks the app wiring, not a real Supabase project or mail delivery.

- In local Supabase/Mailpit or an isolated project and owned test mailbox, create a fictional account, confirm email once, reject an expired link, sign out, sign back in, reload workspace, reset password and verify old password fails. Confirm that missing configuration displays an unavailable message instead of redirecting to Hiring. Verify invalid credentials/duplicate signup do not expose account existence.
- Confirm Build cookies are host-only, HTTP-only and Secure on HTTPS; test a second browser is signed out and a forged cookie cannot create a session. Verify signed-in responses aren't cached. All public pages remain usable when Auth is down.
- No private application data is stored by this app; if adding tables later enforce RLS on every exposed table and scope each user's records to `auth.uid()`. Keep authentication emails and raw tokens out of logs or screenshots.
- Test real mail receipt and recovery before advertising registration. Free auth does not imply guaranteed delivery or always-on hosting.

References: [Supabase Next.js Auth](https://supabase.com/docs/guides/auth/quickstarts/nextjs), [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [pricing](https://supabase.com/pricing).
