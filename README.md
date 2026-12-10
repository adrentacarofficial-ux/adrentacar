# AD Rent a Car Website

Official website and Vercel serverless backend for **AD Rent a Car** (`https://adrentacar.vercel.app/`).

- **Address:** Plot#11 Township sukkur 5, Sukkur, 65200, Pakistan
- **Phone / WhatsApp:** +92 304 0537000
- **Email:** adrentacar.official@gmail.com
- **Hours:** Open 24 hours (Monday – Sunday)

## Project Structure

- `index.html` — Semantic HTML, SEO metadata, Open Graph/Twitter cards, `AutoRental` JSON-LD schema, compact AI chatbot & WhatsApp mini-chat widgets
- `styles.css` — Responsive themes, equal-aspect gallery (`4/3`), 2-tier services layout, compact floating popups (`max-width: 340px`, `max-height: 440px`), and GPU-accelerated animations
- `app.js` — Multilingual UI (`en`, `roman`, `sd`, `ur`), Gmail Compose / `mailto:` and WhatsApp booking handoffs, 5-step booking planner, `localStorage`-persisted WhatsApp mini chat, and Gemini AI chat client
- `api/chat.js` — Vercel Serverless Function calling Gemini `gemini-2.5-flash` via `process.env.GEMINI_API_KEY`
- `api/contact.js` — Optional Vercel Serverless Function for direct booking emails to `adrentacar.official@gmail.com` using Nodemailer; the website form uses Gmail Compose with a `mailto:` fallback
- `api/whatsapp.js` — Vercel Serverless Function supporting 2-way WhatsApp Cloud API + webhook relay + thread polling (`GET /api/whatsapp?threadId=...`) and 100% free `wa.me/923040537000` fallback
- `sitemap.xml` & `robots.txt` — Search engine crawling and indexing setup
- `google7272796c13069782.html` — Google Search Console verification file (do not modify or delete)

## Required & Optional Vercel Environment Variables

Add these in **Vercel Dashboard → Project → Settings → Environment Variables**, then redeploy:

### 1. Gemini AI Chatbot (`/api/chat.js`)
- `GEMINI_API_KEY` — Your Google AI Studio Gemini API key (`gemini-2.5-flash`)

### 2. Optional Direct Email Endpoint (`/api/contact.js`)
- `GMAIL_USER` — Your Gmail address (e.g., `adrentacar.official@gmail.com`)
- `GMAIL_APP_PASSWORD` — 16-character Google App Password (from Google Account → Security → 2-Step Verification → App passwords)
- `CONTACT_TO_EMAIL` *(optional)* — Defaults to `adrentacar.official@gmail.com`

### 3. WhatsApp Mini Chat Popup (`/api/whatsapp.js`) — 100% Free Fallback Included
Without any WhatsApp API tokens, the popup works 100% free by saving the conversation locally and opening `https://wa.me/923040537000?text=...` on click. To enable **2-way live relay inside the popup**, add:
- `WHATSAPP_TOKEN` *(optional)* — Meta WhatsApp Cloud API access token
- `WHATSAPP_PHONE_NUMBER_ID` *(optional)* — Meta WhatsApp Cloud API phone number ID
- `WHATSAPP_VERIFY_TOKEN` *(optional)* — Webhook verification token (defaults to `adrentacar_verify_token`)
- `WHATSAPP_RECIPIENT_NUMBER` *(optional)* — Defaults to `923040537000`
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` *(optional)* — Recommended for persistent multi-instance 2-way message relay across serverless cold starts
