import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import { siteLinks, siteMeta } from "#/lib/seo";

import appCss from "#/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      ...siteMeta,
      { name: "theme-color", content: "#ffffff" },
    ],
    links: [
      ...siteLinks,
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className={"antialiased"}>
        {children}
        <Scripts />
      </body>
    </html>
  ),
});
