# Agent Instructions

NYPTech is the public website of NYP Technopreneurship, Nanyang Polytechnic's student community for builders turning ideas into ventures. It is a single landing page served from a Cloudflare Worker at `nyptech.club`.

## Commands

- `just setup`: Install packages and generate the route tree.
- `just install`: Install packages from the frozen lockfile and generate the route tree.
- `just start`: Run the app locally through `alchemy dev` on port 3000.
- `just check`: Lint, format, and type check with Bun.
- `just test`: Run the tests in `tests/` with Bun.
- `bun test tests/<name>.test.ts`: Run one test file.
- `just secure`: Scan for leaked secrets, vulnerable dependencies, unsafe workflows, and risky code. See [Security Checks](docs/guides/security-checks.md).
- `just plan`: Preview what `just deploy` would create or change.
- `just drift`: Check the stage for changes made outside Alchemy. Exits with 2 when it finds drift and never repairs it.
- `just deploy`: Build and deploy the Worker with Alchemy. Set `environment=<name>` to deploy another stage.
- `just destroy`: Delete every resource of a stage. Refuses to run without an explicit `environment`.

## Stack

TanStack Start with React 19 on Cloudflare Workers, deployed with Alchemy, with shadcn/ui on Base UI, Tailwind CSS 4, Motion, GSAP, and Bun.

## Rules

- Declare the Worker and any bindings in [`alchemy.run.ts`](alchemy.run.ts). The app has no secrets and no Infisical project; when it first needs one, add Infisical as in the conventions and supersede [0003](docs/decisions/0003-alchemy-deployment.md).

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
