import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import ThemeProvider from "#/components/theme-provider";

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
      {
        title: "NYP Technopreneurship",
      },
      {
        name: "description",
        content:
          "NYP Technopreneurship is Nanyang Polytechnic's student community for builders turning ideas into ventures through mentorship, funding guidance, and events.",
      },
    ],
    links: [
      {
        rel: "icon",
        href: "/icon2.jpeg",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className={"antialiased"}>
        <ThemeProvider>{children}</ThemeProvider>
        <Scripts />
      </body>
    </html>
  ),
});
