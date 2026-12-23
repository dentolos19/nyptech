# 0006. Security Headers

- Status: Accepted
- Date: 2026-12-23

## Context

[0004](0004-production-hardening.md) left security headers for a separate review. The site sent none, so any page could frame it and browsers could guess content types. The user's other apps now share one header set.

## Decision

- **Worker responses**: [`src/server.ts`](../../src/server.ts) wraps every response with `secureResponse` from [`src/lib/http.server.ts`](../../src/lib/http.server.ts).
- **Static assets**: These skip the Worker, so the `/*` rule in [`public/_headers`](../../public/_headers) repeats the same headers. A test compares the two.
- **Content Security Policy**: It blocks framing, foreign base URLs, and plugins, but does not restrict scripts. A `script-src` rule would need a nonce for TanStack Start's inline scripts and an exception for the Web Analytics beacon that Cloudflare injects at the edge.

## Consequences

- Browsers that have seen the site use only HTTPS on `nyptech.club` for a year (`Strict-Transport-Security`), so the domain cannot return to plain HTTP. Subdomains are not included.
- Other sites cannot embed the page in a frame.

### References

- [Deployment](../guides/deployment.md)
