// Public endpoint the website posts to. Validates the request, saves it to `leads`,
// and emails a notification through Resend when RESEND_API_KEY and NOTIFY_EMAIL are set.
//
// Secrets (Supabase dashboard → Edge Functions → Secrets):
//   RESEND_API_KEY  – from resend.com (optional; without it requests are only saved)
//   NOTIFY_EMAIL    – the address notifications are sent to
//   FROM_EMAIL      – sender, e.g. "Code Visual <leads@yourdomain.com>" (defaults to Resend's test sender)
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (str(body.website, 200)) return json({ ok: true });

  const source = body.source === "planner" ? "planner" : "contact";
  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const message = str(body.message, 5000);
  const project_type = str(body.project_type, 60);
  const timeline = str(body.timeline, 40);
  const features = Array.isArray(body.features)
    ? body.features.filter((f): f is string => typeof f === "string").slice(0, 20).map((f) => f.slice(0, 60))
    : [];

  if (!name) return json({ error: "Please enter your name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email." }, 400);
  if (source === "contact" && !message) return json({ error: "Please write a message." }, 400);

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Basic flood protection: max 5 submissions per email per hour.
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("email", email)
    .gte("created_at", since);
  if ((count ?? 0) >= 5) return json({ error: "Too many requests. Please try again later." }, 429);

  const { error } = await supabase.from("leads").insert({
    source,
    name,
    email,
    phone: phone || null,
    message: message || null,
    project_type: project_type || null,
    features,
    timeline: timeline || null,
  });
  if (error) {
    console.error("insert failed", error);
    return json({ error: "Something went wrong. Please try again or reach us on WhatsApp." }, 500);
  }

  const resendKey = Deno.env.get("RESEND_API_KEY");
  const notifyTo = Deno.env.get("NOTIFY_EMAIL");
  if (resendKey && notifyTo) {
    const rows: [string, string][] = [
      ["From", `${name} <${email}>`],
      ["Phone", phone],
      ["Project type", project_type],
      ["Features", features.join(", ")],
      ["Timeline", timeline],
      ["Message", message],
    ];
    const html = `<h2>New ${source === "planner" ? "project request" : "message"} from the website</h2><table cellpadding="6">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: Deno.env.get("FROM_EMAIL") ?? "Code Visual <onboarding@resend.dev>",
        to: [notifyTo],
        reply_to: email,
        subject: `New ${source === "planner" ? `${project_type || "project"} request` : "message"} from ${name}`,
        html,
      }),
    });
    // The lead is already saved, so a failed email doesn't fail the request.
    if (!res.ok) console.error("email failed", res.status, await res.text());
  }

  return json({ ok: true });
});
