# ICOIBH 2027 – Conference Website

International Conference on Organoid Intelligence and Biocomputing in Healthcare
12–13 August 2027 · SRM Institute of Science and Technology, Tiruchirappalli

Built with **React + JavaScript (Vite)** and **react-router-dom**. Layout and colours follow the SMARTT 2026 website.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Where to edit content

All text, dates, tracks, fees, committee lists, speakers and links live in **`src/data/conference.js`**.

| What | Where in `conference.js` |
|---|---|
| Paper submission (CMT) link | `conference.submissionUrl` (currently a placeholder) |
| Key dates (deadlines) | `keyDates` – `date: null` shows "To be announced" |
| Registration fees | `fees` – `null` shows "To be announced" |
| Proceedings partner | `conference.proceedings` |
| Footer developer credit | `conference.developedBy` |

Images are in `public/images/`. Paper templates link to Springer's author guidelines (`authorGuidelines.templateUrl`).

## Pages / routes

| Route | Page |
|---|---|
| `/` | Home (hero, about, call for papers, key dates, schedule, registration & pricing, venue) |
| `/about` | University, department, vision/mission, conference objectives |
| `/program` | Keynote speakers, organising committee, student committee |
| `/registration` | Author instructions (Springer template, review process, publication) |
| `/submissions` | Paper submission |
| `/advisory-board` | International / National advisory board |
| `/plan-travel` | Discover Tiruchirappalli |
| `/reach-us` | Contacts + map |

## Adding Supabase later

1. `npm install @supabase/supabase-js`
2. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Follow the comments in `src/services/supabaseClient.js`.
4. Put database calls in `src/services/` (see `registrationService.js` for an example).

## Deploying

`public/_redirects` is included so page refreshes work on Netlify. For Vercel, add a rewrite of all routes to `/index.html`.
