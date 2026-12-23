import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import ThemeProvider from "#/components/theme-provider";

import appCss from "#/styles.css?url";

const SITE_URL = "https://nyptech.club";
const TITLE = "NYP Technopreneurship";
const DESCRIPTION =
  "NYP Technopreneurship is Nanyang Polytechnic's student community for builders turning ideas into ventures through mentorship, funding guidance, and events.";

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
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#ffffff" },
      // Link previews need absolute URLs.
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: TITLE },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: `${SITE_URL}/preview.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "NYP Technopreneurship: Build the company you keep talking about." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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
