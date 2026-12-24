# Design System

## Framework

- React with TanStack Start and TanStack Router file routes in [`src/routes/`](src/routes/).
- shadcn/ui components in the `base-vega` style on Base UI, configured in [`components.json`](components.json), live in [`src/components/ui/`](src/components/ui/).
- Icons come from Lucide, with hand-drawn sketch decorations and icons in [`sketch.tsx`](src/components/sketch.tsx).
- Motion handles entrance animations and the scroll-driven startups showcase.
- [`ThemeProvider`](src/components/theme-provider.tsx) wraps the app.

## Styling

- Tailwind CSS 4 with tokens as CSS variables in [`src/styles.css`](src/styles.css), plus `tw-animate-css` and the shadcn Tailwind preset.
- Merge classes with `cn` from [`src/lib/utils.ts`](src/lib/utils.ts).

## Tokens

- **Brand**: An orange palette with `brand` (`#fd5f00`), `brand-strong` (`#c04800`), `brand-soft` (`#fff0e7`), and `brand-foreground` (white). `brand` is only for large text on white, sketches, and outlines, because it reaches 3.1:1 on white and less than 3:1 on `brand-soft`. Small text, any text on `brand-soft`, and fills behind white text use `brand-strong`, which meets WCAG AA on every light surface.
- **Semantic Colors**: The shadcn set (`background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `card`, `popover`, and `sidebar`) on a warm palette with dark brown foreground text (`#32180b`). `primary` matches `brand-strong`, and `ring` matches `brand`.
- **Charts**: `chart-1` to `chart-5`, from brand orange to pale peach.
- **Radius**: `--radius` is `0.625rem`, with `sm` to `4xl` scaled from it.
- **Fonts**: Geist Variable for body text, controls, and the hero headline, and Fraunces Variable for every other heading. Only the upright Fraunces is loaded, so do not set it in italics.

## Theming

- A `.dark` palette is defined, but the theme provider forces the light theme.

## Layout

- The landing page stacks full-width sections, most wrapped in `SectionShell` with consistent padding, and a fixed navigation bar. Smooth scrolling offsets anchors by the height of the scrolled navigation, so a section starts right below it. The pinned showcase starts at the top of the window instead, which centers it.
- The navigation, sections, and footer share one content width, `max-w-6xl` inside `px-6`, so their edges line up.
- Sections alternate between `background` and `muted`, and the page ends on a `brand-strong` band. Separate content with space, lines, and these backgrounds before reaching for another bordered card.
- Below `md`, the navigation links and buttons move into a menu. Once the hero button is out of view, a short register button takes the place of the club name in the bar.
- Calls to action use `CtaLink` with `primary` (`brand-strong` fill) and `secondary` (bordered white) variants, or `inverse` and `inverse-outline` on the `brand-strong` band. Registering interest is the primary action everywhere, including the footer. Touch targets are at least 44px on mobile.
- Sections start with `SectionHeading`, a short sentence-case label above a serif heading.
- [`Brand`](src/components/brand.tsx) shows the wordmark and club name, and `StartupLogo` shows a startup's logo in a bordered tile. Use `cover` only for logos with wide empty margins, because it crops, and `bleed` for full-bleed dark square logos. The favicon is the "T" of the wordmark.
- The hero places startup logos around the headline like stickers on wide screens, and in a row on others. They are decoration there, so they are hidden from screen readers.
- The error and not-found pages share [`StatusPage`](src/components/status-page.tsx).
- Keyboard focus shows a `ring` outline on every control. The navigation links draw their sketch underline instead.

## Motion

- Each block enters once, through `Reveal`. The hero and stats band enter with CSS so that they show before the scripts load. Under `@media (scripting: none)`, hidden Motion elements and un-drawn paths inside `<main>` stay visible.
- The startups showcase sticks to the window with CSS, and Motion's `useScroll` only picks the startup to show. The `pinned` variant in [`src/styles.css`](src/styles.css) decides when there is room for it. The server renders both layouts so that the page keeps its height, or links such as `/#faq` land in the wrong place.
- Respect reduced motion. The stylesheet shortens all animations and transitions under `prefers-reduced-motion`, and components check `useReducedMotion` before animating. Give Motion elements the same `initial` in both cases and shorten the `transition` instead, or the server and client markup differ.
- The FAQ accordion animates its height with Base UI's exposed panel height.
