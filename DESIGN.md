# Design System

## Styling

- Use the shadcn/ui components on Base UI in [`src/components/ui/`](src/components/ui/) with Tailwind CSS. Icons come from Lucide, and hand-drawn decorations from [`sketch.tsx`](src/routes/-components/sketch.tsx).
- The site is always light and has no dark palette. The `dark` variant in [`src/styles.css`](src/styles.css) only keeps the `dark:` classes of shadcn/ui components from following the device.

## Tokens

- **Brand**: `brand` is only for large text on white, sketches, and outlines, because it reaches 3.1:1 on white and less than 3:1 on `brand-soft`. Small text, any text on `brand-soft`, and fills behind white text use `brand-strong`, which meets WCAG AA on every light surface.
- **Fonts**: Geist for body text, controls, and the hero headline, and Fraunces for every other heading. Only the upright Fraunces is loaded, so do not set it in italics.

## Layout

- Wrap a section in `SectionShell` and start it with `SectionHeading`, a short sentence-case label above a serif heading. The navigation, sections, and footer share one content width, so their edges line up.
- Sections alternate between `background` and `muted`, and the page ends on a `brand-strong` band. Separate content with space, lines, and these backgrounds before reaching for another bordered card.
- Smooth scrolling offsets anchors by the height of the scrolled navigation, so a section starts right below it. The pinned showcase starts at the top of the window instead, which centers it.
- Below `md`, the navigation links and buttons move into a menu. Once the hero button is out of view, a short register button takes the place of the club name in the bar.

## Components

- Calls to action use `CtaLink`, with the `inverse` variants on the `brand-strong` band. Registering interest is the primary action everywhere, including the footer. Touch targets are at least 44px on mobile.
- `StartupLogo` shows a startup's logo from `BRANDS` in a bordered tile. Use `cover` only for logos with wide empty margins, because it crops, and `bleed` for full-bleed dark square logos.
- The startup logos around the hero headline are decoration, so they are hidden from screen readers.
- Keyboard focus shows a `ring` outline on every control. The navigation links draw their sketch underline instead.

## Motion

- Each block enters once, through `Reveal`. The hero and stats band enter with CSS so that they show before the scripts load. Under `@media (scripting: none)`, hidden Motion elements and un-drawn paths inside `<main>` stay visible.
- The startups showcase sticks to the window with CSS, and Motion's `useScroll` only picks the startup to show. The `pinned` variant decides when there is room for it. The server renders both layouts so that the page keeps its height, or links such as `/#faq` land in the wrong place.
- Respect reduced motion. The stylesheet shortens all animations and transitions, and components check `useReducedMotion` before animating. Give Motion elements the same `initial` in both cases and shorten the `transition` instead, or the server and client markup differ.
