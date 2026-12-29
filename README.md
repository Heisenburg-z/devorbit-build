# DevOrbit Build

DevOrbit Build helps developers find open-source work, receive feedback, and show what they shipped. This repository contains the standalone Build web app and is the first project in its own directory.

[Open the Build app](https://devorbit-build.vercel.app/) · [DevOrbit product case study](https://thapelo.devorbit.co.za/projects/devorbit)

## Engineering overview

This open-source Next.js and TypeScript application is a standalone part of the DevOrbit ecosystem. The core recruitment platform and its ASP.NET Core backend are separate private codebases.

- **Developer workflow:** developers discover open-source projects and starter issues and can show what they shipped.
- **Testable local development:** fixture-backed project screens work without a database or private repository access.
- **Authentication boundary:** optional standalone Supabase Auth accounts, independent from DevOrbit Hiring.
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
npm run test:auth-smoke
```

## Standalone Build accounts

Build uses its own Supabase project for email/password registration, verified email, sign-in, password recovery and host-only session cookies. It neither reads nor migrates Hiring users or credentials. Existing shared sessions are intentionally not accepted. Public pages and GitHub listing submission continue to work without Supabase configuration. See [the setup checklist](docs/build-auth.md) for the separate free project, SMTP, redirect URLs and verification steps.

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). The project is licensed under the [MIT License](LICENSE).
