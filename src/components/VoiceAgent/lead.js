/** Customer details the agent collected: kept in memory only, and sent only with their agreement. */

const FIELDS = ['name', 'phone', 'role', 'school', 'students', 'needs'];

/** Add details the AI heard later. It never replaces the number the visitor gave us. */
export function mergeLead(current, incoming) {
  if (!incoming) return current;
  const next = { ...current };
  FIELDS.filter((key) => key !== 'phone').forEach((key) => {
    if (incoming[key]) next[key] = incoming[key];
  });
  if (!current.phone && incoming.phone && incoming.consent) {
    next.phone = incoming.phone;
    next.consent = true;
  }
  return next;
}

export const canSendLead = (lead) => Boolean(lead.consent && lead.phone);

const RETRY_AFTER_MS = [1500, 4000];

/** Email the details to the EduCrop team, trying again if it fails. Resolves to true if sent. */
export async function sendLead(lead, languageId, isUpdate, attempt = 0) {
  try {
    const res = await fetch('/.netlify/functions/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestType: 'voice-lead', ...lead, language: languageId, isUpdate }),
      keepalive: true, // still goes out if the visitor closes the page
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) return true;
  } catch { /* offline: try again below */ }
  if (attempt >= RETRY_AFTER_MS.length) return false;
  await new Promise((resolve) => setTimeout(resolve, RETRY_AFTER_MS[attempt]));
  return sendLead(lead, languageId, isUpdate, attempt + 1);
}
