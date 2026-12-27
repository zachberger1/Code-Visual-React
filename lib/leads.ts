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

// The project URL is public (browsers call it directly), so it is safe to keep here. Set the variable to override it.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tzacjigiqfhxvmjkysrw.supabase.co";

/** Sends a lead to the Supabase `submit-lead` edge function. Throws with a readable message on failure. */
export async function submitLead(lead: LeadInput) {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
}
