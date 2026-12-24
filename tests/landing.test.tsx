import { beforeAll, expect, test } from "bun:test";
import { existsSync } from "node:fs";

import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";

import { Brand } from "#/components/brand";
import { Route as RootRoute } from "#/routes/__root";
import { Route } from "#/routes/index";

type Element = { attributes: Map<string, string>; name: string };

const elements: Element[] = [];
let html = "";

const all = (name: string) => elements.filter((element) => element.name === name);
const links = () =>
  all("a").map(({ attributes }) => ({ ...Object.fromEntries(attributes), href: attributes.get("href")! }));

beforeAll(async () => {
  const Home = Route.options.component as ComponentType;
  html = renderToString(<Home />);
  await new HTMLRewriter()
    .on("*", {
      element: ({ attributes, tagName }) => {
        elements.push({ attributes: new Map([...attributes] as [string, string][]), name: tagName });
      },
    })
    .transform(new Response(html))
    .text();
});

test("links within the page point to a section that exists", () => {
  const ids = elements.map(({ attributes }) => attributes.get("id")).filter(Boolean);
  const anchors = links().filter(({ href }) => href.startsWith("#"));
  expect(anchors.length).toBeGreaterThan(0);
  for (const { href } of anchors) expect(ids).toContain(href.slice(1));
  expect(new Set(ids).size).toBe(ids.length);
});

test("links to other sites use HTTPS, open a new tab, and send no referrer", () => {
  const external = links().filter(({ href }) => !href.startsWith("#") && !href.startsWith("mailto:"));
  expect(external.length).toBeGreaterThan(0);
  for (const link of external)
    expect(link).toMatchObject({ href: expect.stringMatching(/^https:\/\//), rel: "noreferrer", target: "_blank" });
});

test("students can register their interest and email the club", () => {
  const hrefs = links().map(({ href }) => href);
  expect(hrefs).toContain("https://nyptech.fillout.com/t/gFof1XTvNrus");
  expect(hrefs).toContain("mailto:nyptechnopreneurs@gmail.com");
});

test("every image exists and has alternative text", () => {
  expect(all("img").length).toBeGreaterThan(0);
  for (const { attributes } of all("img")) {
    expect(existsSync(`public${attributes.get("src")}`)).toBe(true);
    expect(attributes.has("alt")).toBe(true);
  }
});

test("the page has one main heading and one main region", () => {
  expect(all("h1")).toHaveLength(1);
  expect(all("main")).toHaveLength(1);
});

// The page must not change height after it loads, or links such as `/#faq` land in the wrong section.
test("the server renders both layouts of the startups showcase", () => {
  const layouts = all("div").filter(({ attributes }) => attributes.get("class")?.includes("pinned:"));
  expect(layouts.map(({ attributes }) => attributes.get("class")!.match(/\S*pinned:\S+/)![0])).toEqual([
    "pinned:block",
    "pinned:hidden",
  ]);
});

test("the hero, stats, and header background are visible without scripts", () => {
  const hero = html.slice(html.indexOf('id="top"'), html.indexOf('id="program"'));
  expect(hero).toContain("Build the company");
  expect(hero).toContain("Startups Launched");
  expect(hero).not.toMatch(/opacity:\s*0/);
  const header = all("header")[0];
  expect(header.attributes.get("class")).toContain("bg-background");
});

test("the initial pinned startup card is visible on server render", () => {
  const startups = html.slice(html.indexOf('id="startups"'));
  const article = startups.slice(startups.indexOf("<article"), startups.indexOf("</article>"));
  expect(article).toContain("Virage");
  expect(article).not.toMatch(/opacity:\s*0/);
});

test("the footer links to the interest form and email", () => {
  const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
  expect(footer).toContain("https://nyptech.fillout.com/t/gFof1XTvNrus");
  expect(footer).toContain("mailto:nyptechnopreneurs@gmail.com");
});

test("the program lists what students can take part in", () => {
  const program = html.slice(html.indexOf('id="program"'), html.indexOf('id="who"'));
  for (const name of ["Workshops", "Founder conversations", "Community events", "Funding guidance"])
    expect(program).toContain(name);
});

// The club welcomes students with no idea yet, so the requirements must not ask for one.
test("the requirements do not demand an idea", () => {
  const who = html.slice(html.indexOf('id="who"'), html.indexOf('id="startups"'));
  expect(who).toContain("no idea yet");
  expect(who).toContain("an idea, or the curiosity to find one");
  expect(who).not.toContain("You just need an idea");
});

test("the compact brand keeps the club's name for screen readers", () => {
  const compact = renderToString(<Brand compact />);
  expect(compact).toContain("max-md:sr-only");
  expect(compact).toContain("NYP Technopreneurship");
});

test("the startup logo grid divides evenly on small and wide screens", () => {
  const lists = all("ul").filter(({ attributes }) => attributes.get("class")?.includes("grid-cols-3"));
  expect(lists.length).toBeGreaterThan(0);
  for (const list of lists) expect(list.attributes.get("class")).toContain("sm:grid-cols-5");
});

test("the icons and link preview exist", async () => {
  const { links = [], meta = [] } = await RootRoute.options.head!({} as never);
  const icons = links.filter((link) => link?.rel?.includes("icon")).map((link) => link!.href!);
  const preview = meta.find((tag) => tag && "property" in tag && tag.property === "og:image")!.content!;
  expect(icons).toHaveLength(3);
  expect(preview).toStartWith("https://nyptech.club/");
  for (const path of [...icons, new URL(preview).pathname]) expect(existsSync(`public${path}`)).toBe(true);
});
