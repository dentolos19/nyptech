# Local Development

`just start` runs the Worker on this machine and creates nothing in Cloudflare. It needs no credentials.

`src/routeTree.gen.ts` is written by the running server. `bun x tsr generate` writes it without one.

If the first request after a start is cancelled while the page is still compiling, every later request returns a 500, because the Workers runtime drops the half-finished import. Restart `just start`. Production is not affected.
