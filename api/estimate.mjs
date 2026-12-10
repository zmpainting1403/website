// Estimate form: emails each request to Zach through Resend's HTTP API (no packages).
// Needs RESEND_API_KEY, ESTIMATE_TO (where requests go) and ESTIMATE_FROM (a sender on a domain verified in Resend) in Vercel.
const HITS = new Map();
const FIELDS = { name: 100, phone: 40, email: 200, town: 100, job: 100, heard: 100, company: 200, timing: 200, coi: 10, message: 4000, page: 200 };
const LABELS = { name: "Name", phone: "Phone", email: "Email", town: "Town", job: "Job", heard: "Heard about us", company: "Company or property", timing: "When", coi: "Send COI", message: "About the job", page: "Sent from page" };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ORIGIN = /^https:\/\/((www\.)?zmpainting\.com|[a-z0-9-]+\.vercel\.app)$/;

export default async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false }); }
  const origin = req.headers.origin || "";
  if (origin && !ORIGIN.test(origin)) return res.status(403).json({ ok: false });
  const b = typeof req.body === "object" && req.body ? req.body : {};
  // Bots: a filled hidden field, or a form sent in under 3 seconds, gets a quiet "ok" and nothing is sent.
  if (b.website || (Number(b.t) && Date.now() - Number(b.t) < 3000)) return res.status(200).json({ ok: true });
  const f = {};
  for (const [k, max] of Object.entries(FIELDS)) f[k] = String(b[k] ?? "").trim().slice(0, max);
  if (!f.name || !f.phone || !f.town) return res.status(400).json({ ok: false, error: "missing" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
  const now = Date.now(), recent = (HITS.get(ip) || []).filter((t) => now - t < 3600e3);
  if (recent.length >= 5) return res.status(429).json({ ok: false });
  HITS.set(ip, [...recent, now]);
  const key = process.env.RESEND_API_KEY, to = process.env.ESTIMATE_TO, from = process.env.ESTIMATE_FROM;
  if (!key || !to || !from) return res.status(503).json({ ok: false, error: "not_configured" });
  const photos = (Array.isArray(b.photos) ? b.photos : []).slice(0, 3)
    .filter((p) => p && typeof p.data === "string" && /^[A-Za-z0-9+/=]+$/.test(p.data) && p.data.length < 1.6e6)
    .map((p, i) => ({ filename: `photo-${i + 1}.jpg`, content: p.data }));
  const rows = Object.keys(FIELDS).filter((k) => f[k]).map((k) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${LABELS[k]}</td><td style="padding:4px 0">${esc(f[k]).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const text = Object.keys(FIELDS).filter((k) => f[k]).map((k) => `${LABELS[k]}: ${f[k]}`).join("\n");
  const mail = {
    from, to: to.split(",").map((s) => s.trim()).filter(Boolean),
    subject: `Estimate request: ${f.job || "job"} in ${f.town}`,
    html: `<table>${rows}</table>${photos.length ? `<p>${photos.length} photo(s) attached.</p>` : ""}`,
    text, attachments: photos.length ? photos : undefined,
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) mail.reply_to = f.email;
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(mail) });
    if (!r.ok) return res.status(502).json({ ok: false });
  } catch { return res.status(502).json({ ok: false }); }
  return res.status(200).json({ ok: true });
}
