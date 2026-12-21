# 0004. Harden Production

- Status: Accepted
- Date: 2026-12-21

## Context

An audit of the Alchemy setup found that production Worker assets revalidated on every visit, a second push could cancel a deploy mid-apply, nothing checked for dashboard changes, the Worker could be replaced or deleted by a plan, and `nyptech.club` served no `security.txt` or analytics. Unlike the user's other apps, this site owns its own Cloudflare zone.

## Decision

- **Immutable Assets**: [`public/_headers`](../../public/_headers) caches the hashed `.js`, `.css`, and `.woff2` files in `/assets` for a year. The globs are extension-scoped because `public/assets` also holds unhashed images. A `_headers` file was chosen over the `assets.headers` prop because Vite copies it into the build output, where the asset upload reads it.
- **Deploy Concurrency**: The deploy workflow queues a second push with `cancel-in-progress: false`.
- **Protection**: The production Worker uses `RemovalPolicy.protect`, because Workers can hold Durable Object data. The policy is not a prop, so the plan shows no change for it.
- **Drift Check**: A weekly [drift workflow](../../.github/workflows/drift.yml) runs `just drift` without `--repair`, so it only reports.
- **Observability**: The Worker sets the master `enabled: true` flag.
- **security.txt and Web Analytics**: The production stage declares `Cloudflare.SecurityTxt` and `Cloudflare.Rum.Site` with `autoInstall` and `lite` on the zone, which it looks up instead of managing. The contact is the address the site already publishes, and the expiry is one year out.

### Alternatives Considered

- **Manage the zone with Alchemy.** The zone exists and holds dashboard-managed DNS and redirects, so adopting it risks changing them.
- **`assets.headers` prop.** It works too, but the file keeps the rules next to the assets they describe.
- **Security headers and `www` redirect.** Left out; they touch the production hostname and need separate review.

## Consequences

- The deployment token needs `Zone: Zone: Read` and `Zone: Zone Settings: Edit` on the zone (security.txt) and `Account: Account Settings: Edit` (Web Analytics sites). Until it has them, `just plan` and `just deploy` fail with `Forbidden: Authentication error`.
- `securityExpires` goes stale on 2027-12-20 and needs a yearly renewal.
- The zone already had a dashboard-made Web Analytics site with the same settings, so the stack adopts it with `AdoptPolicy.adopt` instead of creating a duplicate.
- To replace or delete the production Worker, deploy once without `RemovalPolicy.protect`.

### References

- [Deployment](../guides/deployment.md)
- [Drift Workflow](../../.github/workflows/drift.yml)
