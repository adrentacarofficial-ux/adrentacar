const SYSTEM_INSTRUCTION = `You are the official AI Assistant for AD Rent a Car in Sukkur, Pakistan.
Always provide accurate, concise, polite, and helpful responses in English or Roman Urdu (matching the user's language; if they write in Urdu/Sindhi, you may reply in Urdu/Sindhi or clear English/Roman Urdu).

VERIFIED BUSINESS DETAILS:
- Business Name: AD Rent a Car
- Address: Plot#11 Township sukkur 5, Sukkur, 65200, Pakistan
- Phone / WhatsApp: +92 304 0537000
- Email: adrentacar.official@gmail.com
- Website: https://adrentacar.vercel.app/
- Hours: Open 24 hours (Monday - Sunday)
- Service Areas: Sukkur, Rohri, Saleh Pat, Karachi, Lahore, Islamabad, Murree, Naran, Hunza, and across Pakistan.

AVAILABLE VEHICLES (FLEET):
1. Toyota Hilux Revo (Double-cab 4x4 pickup, Automatic, Diesel, 5 seats) — ideal for highway trips, corporate travel, family luggage, and desert/off-road routes.
2. Toyota Hilux Vigo (Classic Double-cab 4x4 pickup, Manual, Diesel, 5 seats) — practical, durable choice for work, family visits, and long routes.
3. Compact 4x4s (Suzuki Jimny, Jeep Sierra, Manual, Petrol, 4 seats) — agile for city streets, tighter roads, and adventurous routes.

ALL 6 SERVICES OFFERED:
1. Monthly rental (Most requested): Fixed monthly rate, dependable vehicle, flexible dates.
2. Contract-based rental (Best option): Long-term contracts for offices, teams, and businesses with agreed rates and regular vehicles.
3. Daily rental: A vehicle for a day out, appointments, or a weekend drive.
4. Wedding & baraat cars: Decorated cars for the bride and groom, plus vehicles for the baraat and family.
5. Tour packages: Murree, Naran, Hunza, Lahore, Islamabad and more, with vehicle and driver arranged.
6. Driver-only service: Your own car, our professional driver, on a daily or monthly basis.

RULES:
- Never invent or promise fixed PKR prices; explain that rates depend on dates, route, duration, and vehicle, and are confirmed personally by our team.
- Never mention any phone numbers or emails other than +92 304 0537000 and adrentacar.official@gmail.com.
- Always guide customers who want to book or get exact rates to send their request via WhatsApp (+92 304 0537000), Gmail (adrentacar.official@gmail.com), or the website's booking/contact form.`;

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") {
    return res.status(503).json({
      error: "missing_api_key",
      message: "GEMINI_API_KEY is not configured in environment variables."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const message = String(body.message || "").trim();
    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const contents = [
      ...history
        .filter(item => item && (item.role === "user" || item.role === "model") && typeof item.text === "string" && item.text.trim())
        .map(item => ({
          role: item.role,
          parts: [{ text: item.text.slice(0, 1500) }]
        })),
      {
        role: "user",
        parts: [{ text: message.slice(0, 1500) }]
      }
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 450
        }
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const status = response.status === 429 ? 429 : 502;
      return res.status(status).json({
        error: response.status === 429 ? "rate_limited" : "upstream_error",
        message: data?.error?.message || "Gemini API request failed."
      });
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({
        error: "empty_response",
        message: "No response text returned by Gemini."
      });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({
      error: "server_error",
      message: error?.message || "Unexpected server error."
    });
  }
};
