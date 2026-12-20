# Deployment

[Alchemy](https://alchemy.run) deploys the app from [`alchemy.run.ts`](../../alchemy.run.ts): the `nyptech-app` Worker on `nyptech.club`, built from the TanStack Start app by `Website.Vite`. It builds the app and creates or updates the Worker in one step. See [ADR 0003](../decisions/0003-alchemy-deployment.md).

| Command                           | Action                                                               |
| --------------------------------- | -------------------------------------------------------------------- |
| `just plan`                       | Preview the changes `just deploy` would make, with the same options. |
| `just deploy`                     | Deploy the `production` stage on `nyptech.club`.                     |
| `just environment=staging deploy` | Deploy a separate `staging` stage on its `workers.dev` URL.          |
| `just environment=<name> destroy` | Delete every resource of a stage. Without `environment`, it refuses. |

## Stages

`environment` selects the stage. An empty environment or `production` deploys the `production` stage; any other name deploys its own stage. `workerName` in `alchemy.run.ts` is the only hard-coded name, and every resource name derives from it. The `production` stage's Worker is `nyptech-app`, and every other stage appends its name, so the `staging` stage's Worker is `nyptech-app-staging`. The stack adopts nothing, so a name that already exists in Cloudflare fails the deploy instead of taking over a live Worker. Only `production` is served on `nyptech.club`; other stages use their `workers.dev` URL.

Deployed stages keep their state in Cloudflare, in the `nyptech-state` Worker, so CI and every machine with the Cloudflare credentials share it. Values stored in state are encrypted with `ALCHEMY_PASSWORD`; keep it in a password manager. The deployment token needs access to Workers Scripts and the `nyptech.club` zone's Workers routes.

## Credentials

The app has no secrets, so there is no Infisical project. Supply `ALCHEMY_PASSWORD`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN` through the process environment, or put them in `.env`, which `just` loads. When the app first needs a secret, follow the Consequences in [ADR 0003](../decisions/0003-alchemy-deployment.md).

## Automatic Deployment

A push to `main` runs the [Alchemy Deployment workflow](../../.github/workflows/deploy.yml) after the [Quality Gate](../../.github/workflows/test.yml) passes. It uses the GitHub `Production` environment, sets the deployment credentials from repository secrets, and runs `just deploy --yes`, since a push to `main` approves the plan printed in the log. A manual run deploys the selected branch.
