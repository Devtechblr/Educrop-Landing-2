/** Customer details the agent collected: kept in memory only, and sent only with their agreement. */

const FIELDS = ['name', 'phone', 'role', 'school', 'place', 'students', 'needs'];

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
    lead.place && `Place: ${lead.place}`,
    lead.students && `Students: ${lead.students}`,
    lead.needs && `Looking for: ${lead.needs}`,
  ].filter(Boolean).join('\n');
}
