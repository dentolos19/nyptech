# Local Development

This guide covers what goes beyond the [README Setup](../../README.md#setup): the local stage and checks. Product behavior is in [`PRODUCT.md`](../../PRODUCT.md).

## Local Stage

- `just start` runs `alchemy dev` from [`alchemy.run.ts`](../../alchemy.run.ts) on http://localhost:3000. The Worker runs on this machine, and the stage's state stays in `.alchemy/`. Nothing is created in Cloudflare, and no credentials are needed.
- The local stage is named after the user, such as `dev_dennise`.
- `just install` regenerates the route tree in `src/routeTree.gen.ts`, and the dev server keeps it current.

## Bindings

The app has no bindings or secrets. When it needs one, declare it on the Worker's `env` in `alchemy.run.ts` and read it with `import { env } from "cloudflare:workers"`. [`src/worker-env.ts`](../../src/worker-env.ts) types `env` from the stack, so there is no generated types file.

## Checks

- `just check` runs lint fixes, formatting, and type checks with Bun. It can rewrite files.
- `just test` runs the tests in `tests/`.
- `just secure` runs the [security checks](security-checks.md).
- The [Quality Gate](../../.github/workflows/test.yml) runs `just check` and `just test` on pull requests and before every deployment.
