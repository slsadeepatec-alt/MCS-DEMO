# MCS Group release review · 2 January 2027

The full application uses Next.js App Router, React, Tailwind, Supabase authentication, profiles, storage and SQL policies. The separate Pages export uses sample data and simulated administration. Its main branch deploys automatically. Keep the review branch separate until approved.

## Findings and changes

- P1. The demo project count used a different mock data provider from the portfolio editor. Both now read portfolioProjects, including drafts. The production published-project metric remains separate. The default popup asset exists, but a root-relative image skipped the Pages prefix. The demo now uses withBasePath and both versions retain readable copy on image failure.
- P2. Native campaign dialog, Escape dismissal, focus restoration, smaller-screen scrolling, stronger service labels, clearer hero copy layout, keyboard sidebar states and a maintenance section spanning four systems. The footer omits the unconfigured social message.
- P3. First-visit normal motion minimum dropped from 850 ms to 350 ms. This is a timer setting, not a measured page speed. Counters animate once and reduced motion skips festive particles. Production metadata, sitemap and robots use mcsgroup.lk.
- P4. Test staff roles and full publishing, exports and restore on staging. Review campaign scheduling, editor revision history, enquiry assignment, currency handling and gallery uploads with the business owners.


This branch contains preview code only. Production server and domain changes remain in the separate full-stack workspace.
