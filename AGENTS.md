# Agent Instructions

NYPTech is the public website of NYP Technopreneurship, Nanyang Polytechnic's student community for builders turning ideas into ventures. It is a single landing page served from a Cloudflare Worker at `nyptech.club`.

## Commands

- `just check`: Lints, formats, and type checks. It can rewrite files.
- `just test`: Runs every test. It needs no services.
- `bun test tests/<topic>.test.ts`: Runs one test file. The page tests end in `.test.tsx`.
- `just secure`: Runs the [security checks](docs/guides/security-checks.md). It needs Docker and uv.

## Rules

- Pushing to `main` deploys production.
- Keep `public/assets/startups/virage.png`. The Initiate project's demo page loads it from `nyptech.club`.

## Documentation

- [Product Specifications](PRODUCT.md)
- [Design System](DESIGN.md)
- [Documentation Guidelines](docs/README.md)
- [Local Development](docs/guides/development.md)
- [Deployment](docs/guides/deployment.md)
- [Security Checks](docs/guides/security-checks.md)
