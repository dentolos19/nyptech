# Deployment

[Alchemy](https://alchemy.run) deploys the app from [`alchemy.run.ts`](../../alchemy.run.ts): the `nyptech-app` Worker on `nyptech.club`, built from the TanStack Start app by `Website.Vite`. It builds the app and creates or updates the Worker in one step. See [ADR 0003](../decisions/0003-alchemy-deployment.md).

| Command                           | Action                                                                     |
| --------------------------------- | -------------------------------------------------------------------------- |
| `just plan`                       | Preview the changes `just deploy` would make, with the same options.       |
| `just drift`                      | Report changes made outside Alchemy. Never repairs; exits with 2 on drift. |
| `just deploy`                     | Deploy the `production` stage on `nyptech.club`.                           |
| `just environment=staging deploy` | Deploy a separate `staging` stage on its `workers.dev` URL.                |
| `just environment=<name> destroy` | Delete every resource of a stage. Without `environment`, it refuses.       |

## Stages

`environment` selects the stage. An empty environment or `production` deploys the `production` stage; any other name deploys its own stage. `workerName` in `alchemy.run.ts` is the only hard-coded name, and every resource name derives from it. The `production` stage's Worker is `nyptech-app`, and every other stage appends its name, so the `staging` stage's Worker is `nyptech-app-staging`. The stack adopts nothing, so a name that already exists in Cloudflare fails the deploy instead of taking over a live Worker. Only `production` is served on `nyptech.club`; other stages use their `workers.dev` URL.

Deployed stages keep their state in the `denizen-state` Worker at `state.dennise.me`, which every project shares and the Denizen repository provisions, so CI and every machine with the Cloudflare credentials use the same state. Values stored in state are encrypted with `ALCHEMY_PASSWORD`; keep it in a password manager. The deployment token needs access to Workers Scripts and the `nyptech.club` zone's Workers routes. The zone resources below also need `Zone: Zone: Read`, `Zone: Zone Settings: Edit` (security.txt), and `Account: Account Settings: Edit` (Web Analytics) on the token.

## Production Protection

The production Worker is protected: a plan that would replace or delete it fails before anything is applied, because a Worker can hold Durable Object data. Other stages are not protected, so `just environment=<name> destroy` still works. To replace the Worker on purpose, deploy without the protection first. See [ADR 0004](../decisions/0004-production-hardening.md).

## Static Asset Headers

[`public/_headers`](../../public/_headers) gives the fingerprinted `.js`, `.css`, and `.woff2` files in `/assets` a one-year `immutable` cache. The unhashed images copied from `public/assets` keep revalidating, and so does the HTML. Narrow the rules if an unhashed file of those types is ever added to `public/assets`.

## Security Headers

The Worker adds the security headers to every response through `secureResponse` in [`src/lib/http.server.ts`](../../src/lib/http.server.ts). Static assets skip the Worker, so the `/*` rule in `public/_headers` repeats them, and `tests/http.test.ts` fails when the two differ. The policy does not restrict scripts, because Cloudflare injects the Web Analytics beacon at the edge. See [ADR 0006](../decisions/0006-security-headers.md).

## Zone Settings

The `nyptech.club` zone is managed in the dashboard, so the stack only reads it. The production stage declares two zone resources on it:

- **security.txt**: Served at `/.well-known/security.txt` with the contact address the site publishes. It expires on `2027-12-20`, so renew `securityExpires` in `alchemy.run.ts` before then.
- **Web Analytics**: Cloudflare's cookieless Web Analytics, injected at the edge, and skipped for visitors from the EU. The stack adopts the zone's existing site, which was first set up in the dashboard, so it never creates a second one. The site sets no cookies and Web Analytics stores no personal data, so no consent banner is needed; mention it in a privacy notice if the club publishes one.

## Credentials

The app has no secrets, so there is no Infisical project. Supply `ALCHEMY_PASSWORD`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN` through the process environment, or put them in `.env`, which `just` loads. When the app first needs a secret, follow the Consequences in [ADR 0003](../decisions/0003-alchemy-deployment.md).

## Automatic Deployment

A push to `main` runs the [Alchemy Deployment workflow](../../.github/workflows/deploy.yml) after the [Quality Gate](../../.github/workflows/test.yml) passes. It uses the GitHub `Production` environment, sets the deployment credentials from repository secrets, and runs `just deploy --yes --detect-drift`, since a push to `main` approves the plan printed in the log. Drift found before the deploy is repaired first, so stale saved state heals on the next deploy. See [0005](../decisions/0005-web-analytics-state-patch.md). A manual run deploys the selected branch. A second push waits for the running deploy instead of cancelling it.

## Drift Check

The [Alchemy Drift workflow](../../.github/workflows/drift.yml) runs `just drift` every Saturday at 00:00 UTC and on demand. It reads the production stage and reports changes made in the dashboard. It exits with 2 when it finds drift, which fails the run and notifies the owner, and it never repairs. Repair on a workstation with `just drift --repair` after reviewing the plan.
