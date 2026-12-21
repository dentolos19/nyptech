# 0005. Web Analytics State Patch

- Status: Accepted
- Date: 2026-12-21

## Context

After [0004](0004-production-hardening.md) adopted the zone's Web Analytics site, the weekly drift check reported `Analytics`. The stack sets `lite`, which Cloudflare never echoes back, so Alchemy `2.0.0-beta.88` sends an update on every deploy and saves the update response. That response omits the beacon `snippet`, which Alchemy's read returns, so the live site never matched the saved one.

## Decision

- **Patch**: [`patches/@alchemy.run%2Fcloudflare@2.0.0-beta.88.patch`](../../patches/@alchemy.run%2Fcloudflare@2.0.0-beta.88.patch), applied by Bun through `patchedDependencies`, re-reads the site after an update, as Alchemy already does after a create.
- **Self-healing deploys**: [`deploy.yml`](../../.github/workflows/deploy.yml) runs `just deploy --yes --detect-drift`, so drift found before a deploy, including the state saved before this patch, is repaired first. The weekly drift check still never repairs.

## Consequences

- The drift check reports the site only when it really differs.
- A deploy also reverts dashboard edits to declared resources before applying the code.
- Remove the patch when Alchemy re-reads the site itself; Bun fails the install if the patched version no longer matches.

### References

- [Production Hardening](0004-production-hardening.md).
- [Deployment](../guides/deployment.md).
