# DevOrbit Build

DevOrbit Build helps developers find open-source work, receive feedback, and show what they shipped. This repository contains the standalone Build web app and is the first project in its own directory.

[Open the Build app](https://devorbit-build.vercel.app/) · [DevOrbit product case study](https://thapelo.devorbit.co.za/projects/devorbit)

## Engineering overview

This open-source Next.js and TypeScript application is a standalone part of the DevOrbit ecosystem. The core recruitment platform and its ASP.NET Core backend are separate private codebases.

- **Developer workflow:** developers discover open-source projects and starter issues and can show what they shipped.
- **Testable local development:** fixture-backed project screens work without a database or private repository access.
- **Authentication boundary:** optional integration with DevOrbit sign-in uses short-lived signed grants and a host-only session.
- **Quality checks:** lint, TypeScript type checking, automated tests and a production build.
- **Contribution-ready:** documented development setup, contribution guidelines and MIT licence.

## Run locally

Install Node.js 22.18 or later and use npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The project page and its starter issue examples use local fixture data. They work without API keys, a database, or access to the private DevOrbit repository.

Run checks before opening a pull request.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Shared DevOrbit sign-in

Build uses DevOrbit's existing sign-in. Configure the DevOrbit web app's Build handoff routes and set the values described in [.env.example](.env.example). This is optional for UI development.

| Build variable | Purpose |
| --- | --- |
| `BUILD_ORIGIN` | Canonical Build origin, for example `https://build.devorbit.co.za`. |
| `DEVORBIT_ORIGIN` | Canonical DevOrbit origin, matching the issuer configured in the DevOrbit web app. |
| `DEVORBIT_BUILD_PUBLIC_KEY` | Ed25519 public key, SPKI DER encoded as base64url. |
| `BUILD_SESSION_SECRET` | At least 32 cryptographically random bytes encoded as base64url. Keep this server-side. |
| `PROJECT_REPOSITORY_URL` | Public GitHub URL used for source and issue links. |

Production origins must use HTTPS and share a registrable domain. The browser binds a short-lived signed DevOrbit grant to the Build sign-in attempt, then posts it back to Build. Build verifies the grant and creates a host-only session lasting up to 15 minutes or until the original DevOrbit session expires, whichever is sooner. Signing out of Build clears its session. DevOrbit keeps its own session.

The DevOrbit web app uses `BUILD_ORIGIN`, `BUILD_ISSUER_ORIGIN`, and `BUILD_SIGN_IN_PRIVATE_KEY`. Generate both keys together and enter the values in the appropriate hosting environment. For localhost testing, use two ports on the same hostname. Provider sign-in also needs the existing DevOrbit OAuth provider setup.

```sh
node --input-type=module -e '
import { generateKeyPairSync, randomBytes } from "node:crypto"
const { publicKey, privateKey } = generateKeyPairSync("ed25519")
console.log("DEVORBIT_BUILD_PUBLIC_KEY=" + publicKey.export({ type: "spki", format: "der" }).toString("base64url"))
console.log("BUILD_SIGN_IN_PRIVATE_KEY=" + privateKey.export({ type: "pkcs8", format: "der" }).toString("base64url"))
console.log("BUILD_SESSION_SECRET=" + randomBytes(32).toString("base64url"))
'
```

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). The project is licensed under the [MIT License](LICENSE).
