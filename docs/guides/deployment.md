# Deployment

A push to `main` deploys production once the [Quality Gate](../../.github/workflows/test.yml) passes. [Alchemy](https://alchemy.run) then builds the site and updates every resource declared in [`alchemy.run.ts`](../../alchemy.run.ts). Preview a deployment with `just plan`.

A second push waits for the running deployment, since stopping one halfway can leave it partly applied. A manual run of the workflow deploys the branch it is started from. The workflow first reverts dashboard changes to the declared resources; see [0005](../decisions/0005-web-analytics-state-patch.md).

## Stages

`just environment=staging deploy` creates a separate copy of the site on a `workers.dev` URL, and `just environment=staging destroy` deletes it. The stack adopts no Worker, so a deployment fails when the name is already taken.

Production's Worker is protected: a plan that would replace or delete it fails before anything changes. To do it on purpose, deploy without `protect` first.

## Credentials

- Set `ALCHEMY_PASSWORD`, `CLOUDFLARE_ACCOUNT_ID`, and `CLOUDFLARE_API_TOKEN` in the shell, in `.env` for production, or in `.env.<name>` for another stage. The token needs access to Workers Scripts and the zone's Workers routes. The production zone also needs `Zone: Zone: Read`, `Zone: Zone Settings: Edit`, and `Account: Account Settings: Edit`.
- `ALCHEMY_PASSWORD` encrypts the secrets in the deployment state. Losing it loses them. The state is in the `denizen-state` Worker, which every project shares; see [0008](../decisions/0008-shared-state-store.md).
- The site has no secrets. Before adding one, follow the consequences in [0003](../decisions/0003-alchemy-deployment.md#consequences).

## Drift

The [Alchemy Drift workflow](../../.github/workflows/drift.yml) fails, and GitHub emails the owner, when a resource was changed outside Alchemy (exit code 2) or could not be checked (3). Read the printed plan, then undo the change by hand or run `just deploy --detect-drift`, since a plain `just deploy` does not notice it. Passing `--yes` or `--repair` to `just drift` changes production.

## Zone

The stack reads the `nyptech.club` zone but does not manage it. Change its DNS and redirects in the dashboard.

- `/.well-known/security.txt` expires on 2027-12-20. Renew `securityExpires` in [`alchemy.run.ts`](../../alchemy.run.ts) before then.
- Web Analytics sets no cookies, stores no personal data, and skips visitors from the EU, so the site needs no consent banner. Mention it in a privacy notice if the club publishes one.

## Response Headers

Static assets skip the Worker, so [`public/_headers`](../../public/_headers) repeats the security headers of [`src/lib/http.server.ts`](../../src/lib/http.server.ts). Change both; a test fails when they differ. The policy does not restrict scripts, because Cloudflare adds the Web Analytics script to the page. See [0006](../decisions/0006-security-headers.md).

Scripts, styles, and `.woff2` fonts in `/assets` are cached for a year, because the build puts a hash in their names. Do not add an unhashed file of those types to `public/assets`.
