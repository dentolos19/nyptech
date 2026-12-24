# Product Specifications

## Purpose

NYPTech is the public website of NYP Technopreneurship, a student-led community at Nanyang Polytechnic for students exploring entrepreneurship. It introduces the club, showcases startups from its community, and directs students to register their interest.

## Users

- **Students**: Nanyang Polytechnic students at any stage, from exploring with no idea yet to running an early venture.
- **Visitors**: Anyone looking up the club, its startups, or its contact and social channels.

## Core Features

The site is a single landing page in [`src/routes/index.tsx`](src/routes/index.tsx) with these sections:

- **Navigation**: Anchor links to the program, startups, and FAQ sections, plus a button to register interest. On small screens they sit in a menu with a contact button, and a register button joins the bar after the hero.
- **Hero**: The headline, the logos of some community startups, and calls to action to register interest through an external form or to see the startups.
- **Stats**: Headline figures for startups, mentors, funding support, and events.
- **Program Overview**: What the club offers, including workshops, founder conversations, community events, and funding guidance.
- **Who Should Apply**: The stages the club serves, from exploring to running a venture, and what applicants do and do not need.
- **Startups Showcase**: Community startups with descriptions and links, pinned and animated on wide screens and stacked on small or short screens or with reduced motion.
- **Success Stories**: Short stories from community startups.
- **FAQ**: Common questions in an accordion. Answers that send students to the club link to its email.
- **Final Call to Action and Footer**: Register interest or contact the club by email, with links to Instagram, LinkedIn, Discord, and Telegram.

Links shared to social apps show [`public/preview.png`](public/preview.png).

## Scope

- Site content is defined as constants at the top of [`src/routes/index.tsx`](src/routes/index.tsx).

### Out of Scope

- The site has no accounts, database, or Worker secret bindings.
- Applications and inquiries are handled outside the site, through the external interest form and email.
