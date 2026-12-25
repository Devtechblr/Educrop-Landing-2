import nodemailer from 'nodemailer';

const JSON_HEADERS = {
  'Content-Type': 'application/json',
};

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value = '') {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

const LANGUAGES = { en: 'English', hi: 'Hindi', kn: 'Kannada', ta: 'Tamil' };

/** Customer details collected by the voice agent. Returns { error } or { mail }. */
function buildVoiceLeadMail(data) {
  const field = (key, max) => stripHeaderBreaks(data[key] || '').slice(0, max);
  const name = field('name', 120);
  const phone = field('phone', 10);

  if (!/^[6-9]\d{9}$/.test(phone) || data.consent !== true) {
    return { error: 'A mobile number and permission to contact are required.' };
  }

  const missing = '(Not given)';
  const rows = [
    ['Name', name || missing],
    ['Phone', `+91 ${phone}`],
    ['Role', field('role', 60) || missing],
    ['School', field('school', 200) || missing],
    ['Place', field('place', 120) || missing],
    ['Students', field('students', 30) || missing],
    ['Looking for', field('needs', 1000) || missing],
    ['Language', LANGUAGES[data.language] || 'English'],
    ['Agreed to be contacted', `Yes, ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} (IST)`],
  ];
  const title = data.isUpdate === true ? 'Updated voice agent enquiry' : 'New voice agent enquiry';
  const cell = 'padding: 8px 12px; border-bottom: 1px solid #e2e8f0; vertical-align: top;';
  return {
    mail: {
      subject: `EduCrop: ${title} from ${name || `+91 ${phone}`}`,
      text: [title, '', ...rows.map(([k, v]) => `${k}: ${v}`), '', 'Heard by voice, so please check the spelling.'].join('\n'),
      html: `<div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px;"><h2 style="color: #0061ec;">${title}</h2><table style="width: 100%; border-collapse: collapse; font-size: 14px;">${rows
        .map(([k, v]) => `<tr><td style="${cell} font-weight: 600;">${k}</td><td style="${cell}">${escapeHtml(v)}</td></tr>`)
        .join('')}</table><p style="font-size: 13px; color: #475569;">Heard by voice, so please check the spelling.</p></div>`,
    },
  };
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { success: false, error: 'Method not allowed' });
  }

  let data;
  try {
    const rawBody = event.isBase64Encoded && event.body
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : (event.body || '{}');
    data = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { success: false, error: 'Invalid request payload' });
  }

  const voiceLead = data?.requestType === 'voice-lead' ? buildVoiceLeadMail(data) : null;
  if (voiceLead?.error) {
    return jsonResponse(400, { success: false, error: voiceLead.error });
  }

  const organizationName = String(data.organizationName || '').trim().slice(0, 200);
  const mailId = stripHeaderBreaks(data.mailId || '').slice(0, 254);
  const contactPerson = String(data.contactPerson || '').trim().slice(0, 120);
  const contactNo = String(data.contactNo || '').trim().slice(0, 30);
  const studentCount = String(data.studentCount || '').trim().slice(0, 30);
  const message = String(data.message || '').trim().slice(0, 4000);

  if (!voiceLead && (!organizationName || !mailId || !contactPerson || !contactNo || !studentCount)) {
    return jsonResponse(400, { success: false, error: 'Please fill in all required fields.' });
  }

  if (!voiceLead && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailId)) {
    return jsonResponse(400, { success: false, error: 'Please enter a valid email address.' });
  }

  const {
    SMTP_HOST = 'smtp.gmail.com',
    SMTP_PORT = '465',
    SMTP_USER,
    SMTP_PASS,
    MAIL_TO,
    VOICE_LEAD_TO = 'Educropblr@gmail.com', // customer details from the voice agent
  } = process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    return jsonResponse(500, {
      success: false,
      error: 'Email service is not configured on the server.',
    });
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const safeSubjectOrg = stripHeaderBreaks(organizationName);
  const safePerson = stripHeaderBreaks(contactPerson);

  const textBody = [
    'New EduCrop Contact Inquiry',
    '',
    `Organization Name: ${organizationName}`,
    `Contact Person: ${contactPerson}`,
    `Email: ${mailId}`,
    `Phone: ${contactNo}`,
    `Student Count: ${studentCount}`,
    `Message: ${message || '(No message provided)'}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px;">
      <h2 style="color: #0061ec; margin-bottom: 16px;">New EduCrop Contact Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 12px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Organization</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(organizationName)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Contact Person</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(contactPerson)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Email</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(mailId)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Phone</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(contactNo)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">Student Count</td><td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(studentCount)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: 600; vertical-align: top;">Message</td><td style="padding: 8px 12px; white-space: pre-wrap;">${escapeHtml(message || '(No message provided)')}</td></tr>
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"EduCrop Website" <${SMTP_USER}>`,
      to: voiceLead ? VOICE_LEAD_TO : MAIL_TO || SMTP_USER,
      ...(voiceLead?.mail || {
        replyTo: mailId,
        subject: `EduCrop Inquiry: ${safeSubjectOrg} (${safePerson})`,
        text: textBody,
        html: htmlBody,
      }),
    });

    return jsonResponse(200, { success: true });
  } catch (err) {
    console.error('Nodemailer send error:', err);
    return jsonResponse(500, {
      success: false,
      error: 'Unable to send email right now. Please try again or reach us on WhatsApp.',
    });
  }
};
