# MCS Group release review · 2 January 2027

The full application uses Next.js App Router, React, Tailwind, Supabase authentication, profiles, storage and SQL policies. The separate Pages export uses sample data and simulated administration. Its main branch deploys automatically. Keep the review branch separate until approved.

## Findings and changes

- P1. The demo project count used a different mock data provider from the portfolio editor. Both now read portfolioProjects, including drafts. The production published-project metric remains separate. The default popup asset exists, but a root-relative image skipped the Pages prefix. The demo now uses withBasePath and both versions retain readable copy on image failure.
- P2. Native campaign dialog, Escape dismissal, focus restoration, smaller-screen scrolling, stronger service labels, clearer hero copy layout, keyboard sidebar states and a maintenance section spanning four systems. The footer omits the unconfigured social message.
- P3. First-visit normal motion minimum dropped from 850 ms to 350 ms. This is a timer setting, not a measured page speed. Counters animate once and reduced motion skips festive particles. Production metadata, sitemap and robots use mcsgroup.lk.
- P4. Test staff roles and full publishing, exports and restore on staging. Review campaign scheduling, editor revision history, enquiry assignment, currency handling and gallery uploads with the business owners.


This branch contains preview code only. Production server and domain changes remain in the separate full-stack workspace.

## Static navigation verification

The Windows export placed 77 segment payloads below nested __next directories. Chrome requested dotted segment names. The npm postbuild step creates missing aliases without replacing originals. The second run created zero extra files. The check-export script verified 216 distinct local references across 80 HTML files. It does not test remote servers, forms or authenticated workflows.

Build with STATIC_EXPORT=true and NEXT_PUBLIC_BASE_PATH=/MCS-DEMO using npm run build. Run node scripts/check-export.mjs from the preview checkout. Inspect in a fresh browser at the configured subpath, including the campaign image, destination enquiry link, reduced motion and admin navigation. Use npm run test:smoke to check mock data and API isolation.

## Chrome verification

The final local Pages run at 390 and 1440 pixels passed. Home, Engineering Services, Travels, VitaNature, D&G Engineering, Artha Academy, Contact and admin entry were checked for overflow. The campaign image loaded, focus entered the dialog and Escape dismissed it. The Sigiriya enquiry URL included the Pages prefix. No page errors, console errors or HTTP error responses were recorded. The local test server needed HEAD support and a larger pending-request queue. These checks do not verify the hosted deployment.

## Simulated admin QA

At 390 px and 1440 px, simulated sign-in and logout passed. Both Overview and Projects displayed six demo entries. The mobile menu was opened, dismissed with Escape and reopened. The desktop run also visited Destinations and VitaNature. After correcting root-relative thumbnails in all three editors, the test recorded zero browser errors and zero HTTP error responses. No customer records or production credentials were used.
