# Product Specifications

## Purpose

NYPTech is the public website of NYP Technopreneurship, a student-led community at Nanyang Polytechnic for students exploring entrepreneurship. It introduces the club, showcases startups from its community, and directs students to register their interest.

## Users

- **Students**: Nanyang Polytechnic students at any stage, from exploring with no idea yet to running an early venture.
- **Visitors**: Anyone looking up the club, its startups, or its contact and social channels.

## Core Features

The site is a single landing page:

- **Registering Interest**: The main action everywhere on the page. It opens an external form.
- **Program**: What the club offers, headline figures, the stages it serves, and what applicants do and do not need.
- **Startups**: Community startups with descriptions and links, and short success stories.
- **FAQ**: Common questions. Answers that send students to the club link to its email.
- **Contact**: Email, Instagram, LinkedIn, Discord, and Telegram.

## Scope

- The content is written in [`src/routes/index.tsx`](src/routes/index.tsx), not managed in the app.
- The site has no accounts or database. Applications and inquiries are handled outside it, through the external form and email.
