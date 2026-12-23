import { expect, test } from "bun:test";

import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  notFound,
  RouterProvider,
} from "@tanstack/react-router";
import { renderToString } from "react-dom/server";

import ErrorPage from "#/components/error";
import NotFound from "#/components/not-found";

async function render(path: string) {
  const root = createRootRoute();
  const router = createRouter({
    routeTree: root.addChildren([
      createRoute({
        getParentRoute: () => root,
        path: "/broken",
        loader: () => {
          throw new Error("secret detail");
        },
      }),
      createRoute({
        getParentRoute: () => root,
        path: "/missing",
        loader: () => {
          throw notFound();
        },
      }),
    ]),
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultErrorComponent: ErrorPage,
    defaultNotFoundComponent: NotFound,
    isServer: true,
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}

test("the error page offers a retry and hides the raw message", async () => {
  const html = await render("/broken");
  expect(html).toContain("Try Again");
  expect(html).toContain('href="/"');
  expect(html).not.toContain("secret detail");
});

test("an unknown page links home", async () => {
  const html = await render("/missing");
  expect(html).toContain("Page Not Found");
  expect(html).toContain('href="/"');
});
