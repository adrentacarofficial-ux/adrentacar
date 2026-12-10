const FALLBACK_WHATSAPP_NUMBER = "923040537000";

// In-memory store for warm serverless instances when Redis is not configured
const memoryThreads = globalThis.__adWhatsappThreads || (globalThis.__adWhatsappThreads = new Map());

async function redisFetch(path, body) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url.replace(/\/$/, "")}${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

async function getThreadMessages(threadId) {
  if (!threadId) return [];
  const redisRes = await redisFetch(`/get/${encodeURIComponent(`wa_thread:${threadId}`)}`);
  if (redisRes && typeof redisRes.result === "string") {
    try {
      return JSON.parse(redisRes.result);
    } catch {}
  }
  return memoryThreads.get(threadId) || [];
}

async function saveThreadMessage(threadId, entry) {
  const existing = await getThreadMessages(threadId);
  const next = [...existing, entry].slice(-50);
  memoryThreads.set(threadId, next);
  memoryThreads.set("__latest_thread_id__", threadId);

  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    await redisFetch(`/set/${encodeURIComponent(`wa_thread:${threadId}`)}`, [JSON.stringify(next), "EX", 604800]);
    await redisFetch("/set/wa_latest_thread_id", [threadId, "EX", 604800]);
  }
  return next;
}

async function getLatestThreadId() {
  const redisRes = await redisFetch("/get/wa_latest_thread_id");
  if (redisRes && typeof redisRes.result === "string" && redisRes.result) {
    return redisRes.result;
  }
  const latest = memoryThreads.get("__latest_thread_id__");
  return typeof latest === "string" ? latest : null;
}

function isCloudConfigured() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

function buildWaMeUrl(text) {
  const number = (process.env.WHATSAPP_RECIPIENT_NUMBER || FALLBACK_WHATSAPP_NUMBER).replace(/[^\d]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  // 1. GET: Meta Webhook Verification OR Thread Polling
  if (req.method === "GET") {
    const query = req.query || {};

    // Meta WhatsApp Cloud API Webhook Verification
    if (query["hub.mode"] === "subscribe") {
      const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || "adrentacar_verify_token";
      if (query["hub.verify_token"] === verifyToken) {
        return res.status(200).send(String(query["hub.challenge"] || ""));
      }
      return res.status(403).json({ ok: false, error: "Invalid verify token" });
    }

    // Popup chat thread polling: GET /api/whatsapp?threadId=...
    const threadId = String(query.threadId || "").trim();
    if (!threadId) {
      return res.status(400).json({ ok: false, error: "threadId query parameter is required." });
    }

    const since = Number(query.since || 0);
    const messages = await getThreadMessages(threadId);
    const filtered = since > 0 ? messages.filter(msg => msg.timestamp > since) : messages;

    return res.status(200).json({
      ok: true,
      threadId,
      cloudConfigured: isCloudConfigured(),
      messages: filtered
    });
  }

  // 2. POST: Incoming Meta Webhook Reply OR Visitor Sending Message
  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

      // Case A: Meta WhatsApp Cloud API Webhook payload (2-way owner reply relay)
      if (body.object === "whatsapp_business_account" && Array.isArray(body.entry)) {
        for (const entry of body.entry) {
          for (const change of (entry.changes || [])) {
            const value = change.value || {};
            const incomingMessages = value.messages || [];
            for (const msg of incomingMessages) {
              const text = msg?.text?.body || msg?.button?.text || "";
              if (!text) continue;
              const match = text.match(/\[#THREAD:([a-zA-Z0-9_-]+)\]/);
              const targetThread = match ? match[1] : await getLatestThreadId();
              if (targetThread) {
                const cleanText = text.replace(/\[#THREAD:[a-zA-Z0-9_-]+\]/g, "").trim();
                await saveThreadMessage(targetThread, {
                  id: msg.id || `owner_${Date.now()}`,
                  sender: "owner",
                  text: cleanText || text,
                  timestamp: Date.now()
                });
              }
            }
          }
        }
        return res.status(200).json({ ok: true, received: "webhook" });
      }

      // Case B: Visitor sending a message from the website WhatsApp popup or Contact form
      const threadId = String(body.threadId || `wa_${Date.now()}`).trim().slice(0, 64);
      const name = String(body.name || "").trim().slice(0, 100);
      const phone = String(body.phone || "").trim().slice(0, 40);
      const message = String(body.message || "").trim().slice(0, 2000);

      if (!message) {
        return res.status(400).json({ ok: false, error: "Message is required." });
      }

      const fullFormattedMessage = [
        name ? `Name: ${name}` : null,
        phone ? `Phone: ${phone}` : null,
        message
      ].filter(Boolean).join("\n");

      const savedMessage = {
        id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        sender: "user",
        name,
        phone,
        text: message,
        timestamp: Date.now()
      };

      await saveThreadMessage(threadId, savedMessage);

      const fallbackUrl = buildWaMeUrl(fullFormattedMessage);

      if (isCloudConfigured()) {
        const recipient = (process.env.WHATSAPP_RECIPIENT_NUMBER || FALLBACK_WHATSAPP_NUMBER).replace(/[^\d]/g, "");
        const cloudEndpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(process.env.WHATSAPP_PHONE_NUMBER_ID)}/messages`;
        const cloudBody = `${fullFormattedMessage}\n\n[#THREAD:${threadId}]`;

        const cloudRes = await fetch(cloudEndpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: recipient,
            type: "text",
            text: { body: cloudBody }
          })
        });

        if (cloudRes.ok) {
          return res.status(200).json({
            ok: true,
            deliveredVia: "cloud_api",
            cloudConfigured: true,
            threadId,
            savedMessage,
            fallbackUrl
          });
        }

        const cloudErr = await cloudRes.json().catch(() => ({}));
        return res.status(200).json({
          ok: true,
          deliveredVia: "free_fallback",
          cloudConfigured: false,
          cloudWarning: cloudErr?.error?.message || "WhatsApp Cloud API returned an error; fallback URL ready.",
          threadId,
          savedMessage,
          fallbackUrl
        });
      }

      // 100% Free mode (no WhatsApp API token configured): message saved to thread + wa.me fallback URL ready
      return res.status(200).json({
        ok: true,
        deliveredVia: "free_fallback",
        cloudConfigured: false,
        threadId,
        savedMessage,
        fallbackUrl
      });
    } catch (error) {
      return res.status(500).json({
        ok: false,
        error: "whatsapp_server_error",
        message: error?.message || "Failed to process WhatsApp message."
      });
    }
  }

  return res.status(405).json({ ok: false, error: "Method not allowed" });
};
