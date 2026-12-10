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

  const organizationName = String(data.organizationName || '').trim().slice(0, 200);
  const mailId = stripHeaderBreaks(data.mailId || '').slice(0, 254);
  const contactPerson = String(data.contactPerson || '').trim().slice(0, 120);
  const contactNo = String(data.contactNo || '').trim().slice(0, 30);
  const studentCount = String(data.studentCount || '').trim().slice(0, 30);
  const message = String(data.message || '').trim().slice(0, 4000);

  if (!organizationName || !mailId || !contactPerson || !contactNo || !studentCount) {
    return jsonResponse(400, { success: false, error: 'Please fill in all required fields.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailId)) {
    return jsonResponse(400, { success: false, error: 'Please enter a valid email address.' });
  }

  const {
    SMTP_HOST = 'smtp.gmail.com',
    SMTP_PORT = '465',
    SMTP_USER,
    SMTP_PASS,
    MAIL_TO,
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
      to: MAIL_TO || SMTP_USER,
      replyTo: mailId,
      subject: `EduCrop Inquiry: ${safeSubjectOrg} (${safePerson})`,
      text: textBody,
      html: htmlBody,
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
