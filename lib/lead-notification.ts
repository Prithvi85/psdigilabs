import "server-only";

import type { NewLead } from "@/lib/lead-repository";

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const DEFAULT_N8N_LEAD_WEBHOOK_URL =
  "https://psdigilabs.app.n8n.cloud/webhook/psdigilabs-lead";
const singleLine = (value: string) => value.replace(/\s+/g, " ").trim();

export async function sendLeadNotification(lead: NewLead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFICATION_TO;
  const from = process.env.LEAD_NOTIFICATION_FROM;

  if (!apiKey || !to || !from) throw new Error("Lead notification email is not configured");

  const fields = [
    ["Name", lead.full_name],
    ["Email", lead.email],
    ["Phone", lead.phone || "Not provided"],
    ["Country", lead.country],
    ["Project Type", lead.project_type],
    ["Service", lead.service],
    ["Company", lead.company || "Not provided"],
    ["Existing Website", lead.existing_website || "Not provided"],
    ["Technology Preferences", lead.tech_preferences || "Not provided"],
    ["Preferred Timeline", lead.preferred_timeline],
    ["Source", lead.source],
    ["Submitted At", lead.created_at],
  ] as const;

  const text = [
    "PSDigiLabs - New Project Enquiry",
    "",
    ...fields.flatMap(([label, value]) => [label + ":", value, ""]),
    "Project Requirements:",
    lead.project_description,
    "",
    "Lead Database ID:",
    lead.id,
  ].join("\n");

  const response = await fetch(RESEND_EMAILS_URL, {
    method: "POST",
    headers: {
      authorization: "Bearer " + apiKey,
      "content-type": "application/json",
      "idempotency-key": "lead/" + lead.id,
      "user-agent": "PSDigiLabs-Website/1.0",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject:
        "New PSDigiLabs Project Enquiry - " +
        singleLine(lead.full_name) +
        " - " +
        singleLine(lead.service),
      text,
      reply_to: lead.email,
    }),
  });

  if (!response.ok) throw new Error("Email provider returned status " + response.status);
}

/**
 * Forwards a newly captured website lead to the n8n lead-capture webhook
 * so Google Sheets logging, AI auto-reply, and team alerts run automatically.
 */
export async function sendLeadToWebhook(lead: NewLead): Promise<void> {
  const webhookUrl =
    process.env.N8N_LEAD_WEBHOOK_URL?.trim() ||
    (process.env.NODE_ENV === "production" ? DEFAULT_N8N_LEAD_WEBHOOK_URL : "");

  if (!webhookUrl) return;

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "user-agent": "PSDigiLabs-Website/1.0",
    },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      leadId: lead.id,
      name: lead.full_name,
      email: lead.email,
      phone: lead.phone,
      country: lead.country,
      service: lead.service,
      project_type: lead.project_type,
      company: lead.company,
      existing_website: lead.existing_website,
      tech_preferences: lead.tech_preferences,
      timeline: lead.preferred_timeline,
      message: lead.project_description,
      source: lead.source || "psdigilabs.in",
      created_at: lead.created_at,
    }),
  });

  if (!response.ok) {
    throw new Error("Lead webhook returned status " + response.status);
  }
}