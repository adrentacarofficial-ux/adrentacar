# AD Rent a Car Website

Official website for **AD Rent a Car** (`https://adrentacar.vercel.app/`).

- **Address:** Plot#11 Township sukkur 5, Sukkur, 65200, Pakistan
- **Phone / WhatsApp:** +92 304 0537000
- **Email:** adrentacar.official@gmail.com
- **Hours:** Open 24 hours (Monday – Sunday)

## Project Structure

- `index.html` — Semantic HTML, SEO metadata, Open Graph/Twitter cards, and `AutoRental` JSON-LD schema
- `styles.css` — Responsive themes, equal-aspect gallery grid (`4/3`), 2-tier services cards, and GPU-accelerated animations
- `app.js` — Multilingual UI (`en`, `roman`, `sd`, `ur`), dual WhatsApp & Gmail booking form, 5-step trip planner, and Gemini AI chatbot client
- `api/chat.js` — Vercel Serverless Function proxying requests to Gemini (`gemini-2.5-flash`) using `process.env.GEMINI_API_KEY`
- `sitemap.xml` & `robots.txt` — Search engine crawling and indexing configuration
- `google7272796c13069782.html` — Google Search Console verification file (do not delete)
- `assets/` — Local vehicle photos, logos, and videos

## How to Configure the Gemini API Key

Get an API key from [Google AI Studio](https://aistudio.google.com/api-keys).

### Option A: Recommended for Vercel Deployment (Keeps Key Private)
1. Open your project in the **Vercel Dashboard**.
2. Go to **Settings → Environment Variables**.
3. Add a new variable:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Paste your Gemini API key
4. Redeploy your project. The frontend automatically sends chat requests to `/api/chat` (`api/chat.js`), which securely reads `process.env.GEMINI_API_KEY`.

### Option B: Direct Client Configuration (Static / Local Preview)
1. Open `app.js`.
2. Locate line 10 near the top of the file:
   ```js
   const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";
   ```
3. Replace `"YOUR_GEMINI_API_KEY"` with your Gemini API key.
   > Note: Only use Option B for local testing or with HTTP referrer restrictions enabled on your key in Google Cloud Console, because client-side keys are visible in browser source code.
