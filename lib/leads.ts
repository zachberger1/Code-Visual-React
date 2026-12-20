export type LeadInput = {
  source: "contact" | "planner";
  name: string;
  email: string;
  phone?: string;
  message?: string;
  project_type?: string;
  features?: string[];
  timeline?: string;
  /** Honeypot field: leave empty */
  website?: string;
};

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;

/** Sends a lead to the Supabase `submit-lead` edge function. Throws with a readable message on failure. */
export async function submitLead(lead: LeadInput) {
  if (!SUPABASE_URL) throw new Error("The form isn't connected yet. Please reach us on WhatsApp or email.");
  const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
}
