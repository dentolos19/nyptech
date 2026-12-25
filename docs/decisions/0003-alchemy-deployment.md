# 0003. Deploy With Alchemy

- Status: Accepted
- Date: 2026-12-20
- Supersedes: [0001](0001-cf-cli-and-vite-integration.md) and [0002](0002-deploy-without-secrets-file.md)

## Context

NYPTech deployed with the beta `cf` CLI and `@cloudflare/vite-plugin` from `cloudflare.config.ts`, as the `nyptech` Worker on `nyptech.club`. Pennywise, Initiate, Space Tekong, and the user's other Cloudflare apps deploy with Alchemy. The user asked on December 20, 2026 to align NYPTech with them. The site reads no environment variables and has no bindings, database, or secrets.

## Decision

[`alchemy.run.ts`](../../alchemy.run.ts) declares the app with Alchemy 2.0.0-beta.88, the version the other apps pin:

- **Worker**: `Website.Vite` builds the TanStack Start app from [`src/server.ts`](../../src/server.ts) with its own Cloudflare Vite plugin, so `vite.config.ts` registers only the app's plugins. The compatibility date turns on `nodejs_compat`, so the app sets no flags.
- **Name**: The app deploys as a new Worker, `nyptech-app` in production and `nyptech-app-<stage>` elsewhere, like Space Tekong's `tekong-app`. The stack adopts nothing.
- **Domain**: Only `production` is served on `nyptech.club`; other stages use their `workers.dev` URL.
- **State**: Deployed stages keep their state in the `nyptech-state` Worker, encrypted with `ALCHEMY_PASSWORD`. `alchemy dev` keeps its state on the machine.
- **No Infisical**: The conventions keep each app's secrets in an Infisical project, but this app has none. The stack reads only the process environment, which supplies `ALCHEMY_PASSWORD`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN`. The deployment workflow therefore has no `INFISICAL_IDENTITY_ID` secret and no `id-token: write` permission, and `.env.template` was removed.

`just plan`, `just deploy`, and `just destroy` run Alchemy for the stage chosen by `environment`. The Alchemy Deployment workflow deploys `main` after the Quality Gate passes.

### Production Cutover

Production cut over on December 20, 2026:

1. `nyptech-app` was deployed from a workstation on its `workers.dev` URL only, without the custom domain, and checked there.
2. `nyptech.club` moved to `nyptech-app` in one call to the Workers domains API with `override_existing_origin`, since Alchemy refuses a hostname attached to another Worker, with no failed requests.
3. The user asked for the old `nyptech` Worker to be deleted the same day. The workflow's first deploy then recorded the domain in the stack.

### Alternatives Considered

- **Adopt the existing `nyptech` Worker.** Alchemy uploads a placeholder that answers every request with a 503 until the real upload finishes, as Space Tekong found, and renaming an adopted Worker later replaces and deletes it.
- **Detach the domain, then deploy.** The site is down until the new Worker attaches it.
- **Add an Infisical project anyway.** It would hold no secrets and add a login step to every deployment.
- **Keep the `cf` CLI.** It works, but NYPTech would be the only app on it.

## Consequences

- One file describes the infrastructure, and a stage is one command away for testing.
- Losing `ALCHEMY_PASSWORD` loses access to the state's encrypted values. The app stores none today.
- When the app first needs a secret, add an Infisical project and the provider as in Pennywise, list the key in `.env.template`, add OIDC to the workflow, and supersede this decision.
- Rolling back means redeploying `83ce064` with the `cf` CLI, which recreates the `nyptech` Worker, and moving the domain back.
- On December 25, 2026, the production Worker was renamed in place from `nyptech-app` to `nyptech`, because the app's main resources share its plain name. Cloudflare kept the Worker's ID, domains, and data. Mentions of `nyptech-app` in earlier text use the old name.

### References

- [Deployment](../guides/deployment.md)
- [Alchemy Deployment Workflow](../../.github/workflows/deploy.yml)
