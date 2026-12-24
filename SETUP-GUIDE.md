# Cognitive Cure — Deployment & Multi-Client Setup Guide

Everything on this website is driven from **`src/data/data.js`**. You can rebrand it for another doctor or clinic in under 10 minutes by editing only `src/data/data.js`.

---

## 1. Connect Booking & Live Schedule Sync (2 Minutes)
1. Open [Google Sheets](https://sheets.new) and create a new spreadsheet (e.g., `Cognitive Cure Appointments`).
2. Click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs`, paste the entire contents of **`google-apps-script.js`**, and save (`Ctrl+S`).
4. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, authorize permissions when prompted, and copy the **Web app URL**.
6. Open `src/data/data.js`, paste the URL into `booking.googleScriptUrl`, and run `npm run build` before deploying!

---

## 2. Auto-Sync Google Reviews Across ALL Your Clients (Using YOUR Own Gmail)
You do **not** need each client's Gmail or a paid third-party widget to show live ratings & auto-sync new reviews:

1. In **your own Google Cloud Console**, create one project, enable **Places API (New)**, and generate **one API key** (Google provides `$200/month` free credit).
2. In your deployed Apps Script project, go to **Project Settings → Script Properties** and add:
   - Key: `PLACES_API_KEY` | Value: *your Google Places API key*
3. Inside `src/data/data.js`, set `reviewsSection.googlePlaceQuery` to the doctor's Google Business name & address (for Cognitive Cure, it's already set to `'Dr Muntasir Khan (Psychiatrist), Block L, House 4 Rd 7, Dhaka 1219'`).
4. **How it works automatically:**
   - Fetches the live star rating (`5.0`) and live total review count (`46 → 47 → 48 → 49 → 50`) in real time.
   - Automatically archives any newly posted Google reviews into the **`Reviews`** sheet tab (so older reviews are never lost when new ones arrive), and returns the full list to the slider!
   - You can reuse that **exact same `PLACES_API_KEY`** across all future doctor websites simply by changing `googlePlaceQuery` in `data.js`.

---

## 3. Enable Facebook Meta Pixel
1. Open `src/data/data.js`.
2. Set `analytics.metaPixelId` to your Pixel ID (e.g., `'123456789012345'`).
3. `PageView` fires automatically on page load, and `Schedule` fires automatically whenever a patient books an appointment.

---

## 4. Customize Content & On-Page SEO
- All clinic copy, doctor bio, 14 services, chamber addresses, fees (`BDT 800` / `BDT 600` follow-up), visiting hours, closed days (`Thursday & Friday`), WhatsApp templates, and on-page SEO (`seo.title`, `seo.description`, `seo.keywords`) live in **`src/data/data.js`**.
- Also update the static meta tags and JSON-LD schema inside **`index.html`**, plus `public/sitemap.xml`.
