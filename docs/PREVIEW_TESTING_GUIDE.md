# MCS Group Preview – Tester Guide

Welcome to the **MCS Group Website Preview Environment**. Thank you for helping review the layout, content accuracy, and user experience across MCS Engineering and MCS Ceylon Travels.

## 1. Opening the Preview
- Local testing URL: `http://localhost:3001` (or the private staging URL shared with you).
- Look for the amber top banner: **MCS GROUP WEBSITE – PREVIEW VERSION**.

## 2. What You Can Test
1. **Homepage (`/`)**: Hero composition, business division cards, engineering services preview, Sri Lanka destination cards, Senior Citizen Tourism highlight, and WhatsApp links.
2. **About Us (`/about`)**: Group vision, mission, organisational chart, and MCS Engineering team structure.
3. **MCS Engineering (`/engineering`, `/engineering/services`, `/engineering/services/[slug]`, `/engineering/projects`)**:
   - Browse all 8 engineering service categories and filter by category or keyword.
   - Open individual service pages and inspect Retail Items confirmation notes.
   - Verify the Projects page shows an honest empty state (no fabricated projects).
4. **MCS Ceylon Travels (`/travels`, `/travels/services`, `/travels/destinations`, `/travels/destinations/[slug]`, `/travels/packages`, `/travels/senior-tourism`)**:
   - Test destination category filters and search.
   - Test travel package category/destination filters.
   - Review Senior Citizen Tourism readability, contrast, and accessibility.
5. **Contact & Demo Forms (`/contact`)**:
   - Test validation (try submitting empty/invalid fields).
   - Submit a test enquiry and confirm the **DEMO MODE** banner and toast appear.
6. **MCS VitaNature (`/vitanature`, `/vitanature/products`, `/vitanature/products/[category]`, `/vitanature/markets`, `/vitanature/quality`, `/vitanature/enquiry`)**:
   - Confirm the **Proposed Division · Under Development** notice banner is visible and never presents unverified factories, certifications, or active stock.
   - Explore all 6 planned product categories and verify the demo UI specification cards (`DEMO UI SAMPLE ONLY`) and empty states.
   - Review Domestic & International Export market pathways and the 4-stage manufacturing workflow.
   - Test `/vitanature/enquiry` validation and Confirm the **DEMO MODE** banner and local test log appear after submission.
7. **Demo Admin Dashboard (`/admin`)**:
   - Open the simulated Admin UI, test search, pagination, status dropdowns, the **MCS VitaNature (Demo)** tab (domestic/export enquiry filter & simulated division status toggle), modals, and `Reset Demo Data`.

## 3. Features Using Mock Data / Disabled Backend
- Enquiries are **not** emailed or stored on a server database.
- Demo Admin statistics and sample `[DEMO]` enquiries are synthetic test records.
- WhatsApp links open pre-filled WhatsApp URLs (`+94762754503`) for link verification.

## 4. Submitting Feedback
Please complete `docs/TESTER_FEEDBACK_TEMPLATE.md` and share screenshots for any layout, wording, or mobile responsiveness issues. Do not enter real personal or payment information into demo forms.
