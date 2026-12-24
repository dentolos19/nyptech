import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Secrets from "alchemy/Secrets";
import { Stack } from "alchemy/Stack";
import { passphraseEncryption } from "alchemy/State/PassphraseEncryption";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

const workerName = "nyptech";
const productionStage = "production";
const domain = "nyptech.club";
// Security researchers reach the club at the address the site already publishes in `src/routes/index.tsx`.
const securityContact = "mailto:nyptechnopreneurs@gmail.com";
// RFC 9116 asks for an expiry of at most a year. Renew it with the first deploy after this date.
const securityExpires = "2027-12-20T00:00:00Z";

/**
 * Derives every resource name from `workerName`: the app Worker is `nyptech-app`. Every stage other than production
 * appends its own name, so `nyptech-app` becomes `nyptech-app-staging`. Names only allow lowercase letters, digits,
 * and hyphens, so `dev_dennise` becomes `dev-dennise`.
 */
const names = Effect.gen(function* () {
  const { stage } = yield* Stack;
  const suffix = stage === productionStage ? "" : `-${stage.toLowerCase().replace(/[^a-z0-9-]+/g, "-")}`;
  return (resource?: string) => `${workerName}${resource ? `-${resource}` : ""}${suffix}`;
});

/** Workers can hold Durable Object data, so production refuses a plan that would replace or delete the Worker. */
const protectProduction = Alchemy.RemovalPolicy.protect(Effect.map(Stack, ({ stage }) => stage === productionStage));

export const App = Cloudflare.Website.Vite(
  "App",
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const name = yield* names;
    const production = stage === productionStage;
    return {
      // A new Worker that replaces the `nyptech` Worker deployed before Alchemy. See decision 0003.
      name: name("app"),
      main: "./src/server.ts",
      // The date turns on `nodejs_compat`, which TanStack Start needs, so the app sets no flags.
      compatibility: { date: "2026-10-01" },
      // Production is served only on its custom domain; other stages use their workers.dev URL.
      domain: production ? domain : undefined,
      workersDev: !production,
      dev: { port: 3000 },
      observability: {
        enabled: true,
        logs: { enabled: true, invocationLogs: true },
        traces: { enabled: true },
        issues: { enabled: true },
      },
    };
  }),
);

export type AppEnv = Cloudflare.InferEnv<typeof App>;

export default Alchemy.Stack(
  "NypTech",
  {
    providers: Cloudflare.providers(),
    // The app has no secrets, so the stack reads only the deployment credentials and `ALCHEMY_PASSWORD` from the
    // process environment. See decision 0003.
    secrets: Secrets.ProcessEnv(),
    // `alchemy dev` keeps its state on this machine; deployed stages use the store that every project
    // shares, which the Denizen repository provisions, with secrets in state encrypted by `ALCHEMY_PASSWORD`.
    state:
      process.env.ALCHEMY_DEV === "true"
        ? Alchemy.localState()
        : Cloudflare.state({ workerName: "denizen-state", domain: "state.dennise.me" }).pipe(
            Layer.provide(Layer.orDie(passphraseEncryption({ passphrase: Config.Redacted("ALCHEMY_PASSWORD") }))),
          ),
  },
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const app = yield* App.pipe(protectProduction);

    // The zone belongs to this app alone and is managed outside Alchemy, so the stack only reads it. Zone settings
    // exist only for the production domain; other stages use `workers.dev`.
    if (stage === productionStage) {
      const zone = Cloudflare.Zone.Zone.lookup({ name: domain });
      yield* Cloudflare.SecurityTxt.SecurityTxt("SecurityTxt", {
        zoneId: zone.zoneId,
        contact: [securityContact],
        expires: securityExpires,
      });
      // Cookieless Web Analytics, injected at the edge. Visitors from the EU are skipped (`lite`). The zone already had
      // a dashboard-made site with these settings, so the stack adopts it instead of creating a duplicate.
      yield* Cloudflare.Rum.Site("Analytics", { zoneTag: zone.zoneId, autoInstall: true, lite: true }).pipe(
        Alchemy.AdoptPolicy.adopt(true),
      );
    }

    return { url: app.url };
  }),
);
