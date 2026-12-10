const nodemailer = require("nodemailer");

const TARGET_EMAIL = process.env.CONTACT_TO_EMAIL || "adrentacar.official@gmail.com";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPass) {
    return res.status(503).json({
      ok: false,
      error: "missing_gmail_config",
      message: "Gmail SMTP credentials (GMAIL_USER / GMAIL_APP_PASSWORD) are not configured on the server."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || "").trim();
    const pickup = String(body.pickup || "").trim();
    const date = String(body.date || "").trim();
    const notes = String(body.notes || "").trim();
    const customerEmail = String(body.email || "").trim();

    if (!name || !phone || !service || !pickup || !date) {
      return res.status(400).json({
        ok: false,
        error: "validation_error",
        message: "Please provide name, phone, service type, pickup location, and preferred date."
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    });

    const subject = `Booking Request: ${service} - ${name} | AD Rent a Car`;
    const textBody = [
      "New Booking / Inquiry via AD Rent a Car Website",
      "-----------------------------------------------",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      customerEmail ? `Customer Email: ${customerEmail}` : null,
      `Service Type: ${service}`,
      `Pickup City / Location: ${pickup}`,
      `Preferred Date: ${date}`,
      `Notes: ${notes || "None provided"}`,
      "",
      "Source: https://adrentacar.vercel.app/"
    ].filter(Boolean).join("\n");

    const htmlBody = `
      <div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;padding:20px;border:1px solid #e4dfd3;border-radius:12px;background:#fffdf8;color:#242820;">
        <h2 style="margin:0 0 12px;color:#a45b32;">New Booking Request — AD Rent a Car</h2>
        <p style="margin:0 0 16px;color:#686d62;font-size:13px;">Submitted from https://adrentacar.vercel.app/</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;width:170px;">Full Name</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;">Phone / WhatsApp</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(phone)}</td></tr>
          ${customerEmail ? `<tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;">Customer Email</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(customerEmail)}</td></tr>` : ""}
          <tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;">Service Type</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(service)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;">Pickup Location</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(pickup)}</td></tr>
          <tr><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;font-weight:700;">Preferred Date</td><td style="padding:8px 0;border-bottom:1px solid #e4dfd3;">${escapeHtml(date)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:700;vertical-align:top;">Notes</td><td style="padding:8px 0;">${escapeHtml(notes || "None provided")}</td></tr>
        </table>
      </div>
    `;

    await transporter.sendMail({
      from: `"AD Rent a Car Website" <${gmailUser}>`,
      to: TARGET_EMAIL,
      replyTo: customerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail) ? customerEmail : undefined,
      subject,
      text: textBody,
      html: htmlBody
    });

    return res.status(200).json({
      ok: true,
      message: `Booking request sent directly to ${TARGET_EMAIL}.`
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "smtp_error",
      message: error?.message || "Failed to send email via Gmail SMTP."
    });
  }
};
