# 0007. Showcase Without GSAP

- Status: Accepted
- Date: 2026-12-23

## Context

GSAP ScrollTrigger pinned the startups showcase. It added a spacer after the scripts loaded, and React swapped the stacked layout for the pinned one at the same time. The page changed height by thousands of pixels, so links such as `/#faq` and a reload in the middle of the page landed in the wrong section. GSAP also repeated the entrance animations that Motion already ran.

## Decision

Stick the showcase to the window with CSS `position: sticky`, and use Motion's `useScroll` to pick the startup to show. Render both layouts on the server and let the `pinned` CSS variant show one. Remove `gsap`.

Keeping GSAP and scrolling to the section again after it loads was rejected, because the page would still jump.

## Consequences

- The height comes from CSS alone, so links and reloads land correctly, and the page has one animation library.
- The HTML holds the showcase twice. CSS hides one copy from everyone, including screen readers.
