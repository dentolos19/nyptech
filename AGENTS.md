# Agent Instructions

NYPTech is the public website of NYP Technopreneurship, Nanyang Polytechnic's student community for builders turning ideas into ventures. It is a single landing page served from a Cloudflare Worker at `nyptech.club`.

## Commands

- `just check`: Lint, format, and type check with Bun. It can rewrite files.
- `just test`: Run every test. It needs no services.
- `bun test tests/<topic>.test.ts`: Run one test file. The page tests end in `.test.tsx`.
- `just secure`: Scan for leaked secrets, vulnerable dependencies, unsafe workflows, and risky code. It needs Docker and uv.
- `just drift`: Report changes made outside Alchemy to the production resources. Never repairs.
- `just destroy`: Delete every resource of a stage. Refuses to run without an explicit `environment`.

## Rules

- Declare the Worker and any bindings in [`alchemy.run.ts`](alchemy.run.ts). The app has no secrets and no Infisical project; when it first needs one, add Infisical as in the conventions and supersede [0003](docs/decisions/0003-alchemy-deployment.md).
- Pushing to `main` deploys production. See [Deployment](docs/guides/deployment.md#automatic-deployment).
- Keep `public/assets/startups/virage.png`. The Initiate project's demo page loads it from `nyptech.club`.

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
