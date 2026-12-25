/** Customer details the agent collected: kept in memory only, and sent only with their agreement. */

const FIELDS = ['name', 'phone', 'role', 'school', 'students', 'needs'];

/** Add what the server heard this turn. An empty value never wipes one already given. */
export function mergeLead(current, incoming) {
  if (!incoming) return current;
  const next = { ...current, consent: Boolean(incoming.consent) };
  FIELDS.forEach((key) => {
    if (incoming[key]) next[key] = incoming[key];
  });
  return next;
}

export const canSendLead = (lead) => Boolean(lead.consent && lead.phone);

/** Email the details to the EduCrop team. Resolves to true if it was sent. */
export async function sendLead(lead, languageId, isUpdate) {
  try {
    const res = await fetch('/.netlify/functions/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestType: 'voice-lead', ...lead, language: languageId, isUpdate }),
      keepalive: true, // still goes out if the visitor closes the page
    });
    const json = await res.json().catch(() => ({}));
    return Boolean(res.ok && json.success);
  } catch {
    return false;
  }
}

/** The same details as a WhatsApp message, for when the email can't be sent. */
export function leadMessage(lead) {
  return [
    'Hello EduCrop, please contact me.',
    lead.name && `Name: ${lead.name}`,
    `Phone: +91 ${lead.phone}`,
    lead.school && `School: ${lead.school}`,
    lead.students && `Students: ${lead.students}`,
    lead.needs && `Looking for: ${lead.needs}`,
  ].filter(Boolean).join('\n');
}
