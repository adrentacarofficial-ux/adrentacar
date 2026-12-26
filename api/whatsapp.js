const FALLBACK_WHATSAPP_NUMBER = "923040537000";

// Template used when the 24-hour customer-service window is closed (Meta
// error 131047). The template carries the visitor's message as a body
// variable, so delivery still works outside the window. Created in WhatsApp
// Manager as a Utility template, English. LANGUAGE CODE "en" MUST be
// confirmed in WhatsApp Manager once the template is APPROVED — while it is
// still IN REVIEW, template sends fail and the code below degrades
// gracefully to an honest failure (never to a fake "delivered" state).
const INQUIRY_TEMPLATE_NAME = "website_inquiry";
const INQUIRY_TEMPLATE_LANGUAGE = "en";

// WhatsApp message ids (wamids) are only useful while the visitor's thread
// is alive; keep the same 7-day TTL as thread messages.
const WAMID_THREAD_TTL_SECONDS = 604800;

// In-memory store for warm serverless instances when Redis is not configured
const memoryThreads = globalThis.__adWhatsappThreads || (globalThis.__adWhatsappThreads = new Map());
// wamid (outbound WhatsApp message id) -> threadId, for routing the owner's
// reply to the right visitor when several visitors message at once.
const memoryWamidThreads = globalThis.__adWhatsappWamids || (globalThis.__adWhatsappWamids = new Map());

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

// --- wamid -> thread mapping (multi-user reply routing) ---------------------
// When a Cloud message is sent, Meta returns its message id (wamid). We
// store wamid -> threadId so that when the owner quote-replies to that
// message, the webhook can route the reply to exactly that visitor's thread
// — even when 10 visitors messaged within the hour. Without this, a reply
// could only fall back to the most recent thread.
async function saveWamidThread(wamid, threadId) {
  if (!wamid || !threadId) return;
  memoryWamidThreads.set(wamid, threadId);
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    await redisFetch(`/set/${encodeURIComponent(`wa_wamid:${wamid}`)}`, [threadId, "EX", WAMID_THREAD_TTL_SECONDS]);
  }
}

async function getThreadByWamid(wamid) {
  if (!wamid) return null;
  const redisRes = await redisFetch(`/get/${encodeURIComponent(`wa_wamid:${wamid}`)}`);
  if (redisRes && typeof redisRes.result === "string" && redisRes.result) {
    return redisRes.result;
  }
  const threadId = memoryWamidThreads.get(wamid);
  return typeof threadId === "string" ? threadId : null;
}

function isCloudConfigured() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

function buildWaMeUrl(text) {
  const number = (process.env.WHATSAPP_RECIPIENT_NUMBER || FALLBACK_WHATSAPP_NUMBER).replace(/[^\d]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// One Cloud API call; returns { ok, status, data } where data is the parsed
// JSON body (or {}). Callers read data.error.code (e.g. 131047) on failure
// and data.messages[0].id (the wamid) on success.
async function sendCloudMessage(payload) {
  const cloudEndpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(process.env.WHATSAPP_PHONE_NUMBER_ID)}/messages`;
  const res = await fetch(cloudEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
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

              // Resolve the visitor thread, in priority order:
              // (a) quoted-message context: the owner quote-replied to one of
              //     our outbound messages -> wamid -> thread map. This is the
              //     only correct route when several visitors message at once.
              // (b) [#THREAD:<id>] tag inside the reply text.
              // (c) latest thread, only as a last resort.
              let targetThread = null;
              let resolvedVia = null;
              const quotedId = msg?.context?.id;
              if (quotedId) {
                targetThread = await getThreadByWamid(quotedId);
                if (targetThread) resolvedVia = "quoted";
              }
              if (!targetThread) {
                const match = text.match(/\[#THREAD:([a-zA-Z0-9_-]+)\]/);
                if (match) {
                  targetThread = match[1];
                  resolvedVia = "tag";
                }
              }
              if (!targetThread) {
                targetThread = await getLatestThreadId();
                resolvedVia = "latest";
              }

              if (targetThread) {
                const cleanText = text.replace(/\[#THREAD:[a-zA-Z0-9_-]+\]/g, "").trim();
                await saveThreadMessage(targetThread, {
                  id: msg.id || `owner_${Date.now()}`,
                  sender: "owner",
                  text: cleanText || text,
                  timestamp: Date.now(),
                  via: resolvedVia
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
        const cloudBody = `${fullFormattedMessage}\n\n[#THREAD:${threadId}]`;

        // Attempt 1: free-form text (free inside the 24-hour window).
        const freeForm = await sendCloudMessage({
          messaging_product: "whatsapp",
          to: recipient,
          type: "text",
          text: { body: cloudBody }
        });

        if (freeForm.ok) {
          const wamid = freeForm.data?.messages?.[0]?.id;
          if (wamid) await saveWamidThread(wamid, threadId);
          return res.status(200).json({
            ok: true,
            deliveredVia: "cloud_api",
            deliveryMethod: "text",
            cloudConfigured: true,
            threadId,
            savedMessage,
            fallbackUrl
          });
        }

        const cloudErr = freeForm.data?.error || {};
        const cloudErrMessage = cloudErr.message || "WhatsApp Cloud API returned an error.";

        // Attempt 2: the 24-hour window is closed (error 131047). Send the
        // approved Utility template instead, carrying the visitor's message
        // as a body variable. If the template is still IN REVIEW (or fails
        // for any other reason), do NOT pretend the message was delivered —
        // report an honest failure.
        if (cloudErr.code === 131047) {
          // Template body parameters are capped (~1024 chars each); keep the
          // visitor message short enough that the thread tag still fits.
          const templateMessage = `${message.slice(0, 950)}${message.length > 950 ? "…" : ""}\n\n[#THREAD:${threadId}]`;
          const template = await sendCloudMessage({
            messaging_product: "whatsapp",
            to: recipient,
            type: "template",
            template: {
              name: INQUIRY_TEMPLATE_NAME,
              language: { code: INQUIRY_TEMPLATE_LANGUAGE },
              components: [
                {
                  type: "body",
                  parameters: [
                    { type: "text", text: name || "Website visitor" },
                    { type: "text", text: phone || "—" },
                    { type: "text", text: templateMessage }
                  ]
                }
              ]
            }
          });

          if (template.ok) {
            const wamid = template.data?.messages?.[0]?.id;
            if (wamid) await saveWamidThread(wamid, threadId);
            return res.status(200).json({
              ok: true,
              deliveredVia: "cloud_api",
              deliveryMethod: "template",
              templateName: INQUIRY_TEMPLATE_NAME,
              cloudConfigured: true,
              threadId,
              savedMessage,
              fallbackUrl
            });
          }

          const tplErr = template.data?.error || {};
          return res.status(200).json({
            ok: true,
            deliveredVia: "cloud_failed",
            cloudConfigured: true,
            cloudWarning: `WhatsApp 24-hour window is closed (131047) and the ${INQUIRY_TEMPLATE_NAME} template could not be sent (${tplErr.message || "template send failed"}). Message was saved but NOT delivered to WhatsApp.`,
            threadId,
            savedMessage,
            fallbackUrl
          });
        }

        // Any other Cloud error: honest failure, never presented as delivery.
        return res.status(200).json({
          ok: true,
          deliveredVia: "cloud_failed",
          cloudConfigured: true,
          cloudWarning: cloudErrMessage,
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
