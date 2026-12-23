// Admission enquiry from the website → email to the school office.
// Used by the Vercel function (api/enquiry.js) and by `npm run dev` (vite.config.js).
// Settings come from environment variables; nothing secret lives in this file:
//   SMTP_HOST, SMTP_PORT, SMTP_SECURE ("true" for port 465), SMTP_USER, SMTP_PASSWORD,
//   EMAIL_FROM (defaults to SMTP_USER), ENQUIRY_TO (defaults to the school's address).
import nodemailer from 'nodemailer';

const SCHOOL_EMAIL = 'skpsudairamsar@gmail.com';
const CAMPUSES = {
  udairamsar: 'Shree Krishna Public School, Udairamsar',
  lkps: 'LKPS English Academy, Gangashahar',
};
// Classes each campus teaches (same lists as the form).
const CLASSES = {
  udairamsar: new Set(['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)]),
  lkps: new Set(['Pre-Nursery', 'Nursery', 'LKG', 'UKG', ...Array.from({ length: 5 }, (_, i) => `Class ${i + 1}`)]),
};

// Best effort per server instance: at most 5 enquiries a phone/IP per 10 minutes.
const recent = new Map();
function limited(key) {
  const now = Date.now();
  const hits = (recent.get(key) || []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > 5;
}

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let transport;
function mailer() {
  if (transport) return transport;
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null;
  const secure = String(SMTP_SECURE).toLowerCase() === 'true';
  transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || (secure ? 465 : 587),
    secure,
    requireTLS: !secure,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  return transport;
}

/** Returns { status, body }. Never throws. */
export async function handleEnquiry(input, ip = '') {
  try {
    const b = input && typeof input === 'object' ? input : {};
    // Bots fill the hidden "website" field, or submit faster than a person can type.
    if (clean(b.website, 200) || (Number(b.startedAt) && Date.now() - Number(b.startedAt) < 2500)) {
      return { status: 200, body: { ok: true } };
    }
    const parent = clean(b.parent, 80);
    const child = clean(b.child, 80);
    const grade = clean(b.grade, 20);
    const campus = clean(b.campus, 20);
    const note = clean(b.note, 1000);
    const phone = clean(b.phone, 20).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

    if (parent.length < 2 || child.length < 1 || !CAMPUSES[campus] || !CLASSES[campus].has(grade)) {
      return { status: 400, body: { ok: false, message: 'Please fill in your name, your child’s name, the campus and the class.' } };
    }
    if (!/^[6-9]\d{9}$/.test(phone)) return { status: 400, body: { ok: false, message: 'Please enter a valid 10-digit mobile number.' } };
    if (limited(`p:${phone}`) || (ip && limited(`i:${ip}`))) {
      return { status: 429, body: { ok: false, message: 'We already have your enquiry. Our office will call you soon.' } };
    }

    const t = mailer();
    if (!t) return { status: 503, body: { ok: false, message: 'Online enquiries are not set up yet.' } };

    const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
    const rows = [
      ['Parent', parent],
      ['Mobile', `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`],
      ['Child', child],
      ['Class', grade],
      ['Campus', CAMPUSES[campus]],
      ['Message', note || '—'],
      ['Received', when],
    ];
    const text = ['New admission enquiry from the website', '', ...rows.map(([k, v]) => `${k}: ${v}`), '', `Call: +91${phone}`, `WhatsApp: https://wa.me/91${phone}`].join('\n');
    const html = `<!doctype html><html><body style="margin:0;background:#f3eee3;font-family:Arial,Helvetica,sans-serif;color:#0b1b3a">
<div style="max-width:560px;margin:0 auto;padding:24px 16px">
  <div style="background:#0b1b3a;color:#fff;border-radius:14px 14px 0 0;padding:18px 22px">
    <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#e3c27a">Website enquiry</div>
    <div style="font-size:20px;font-weight:bold;margin-top:4px">${esc(child)} · ${esc(grade)}</div>
  </div>
  <div style="background:#fff;border-radius:0 0 14px 14px;padding:8px 22px 22px">
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows.map(([k, v]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #eee;color:#6b7280;width:110px;vertical-align:top">${k}</td><td style="padding:10px 0;border-bottom:1px solid #eee;white-space:pre-line">${esc(v)}</td></tr>`).join('')}
    </table>
    <div style="margin-top:20px">
      <a href="tel:+91${phone}" style="display:inline-block;background:#0b1b3a;color:#fff;text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:bold;margin:0 8px 8px 0">Call ${esc(parent.split(' ')[0])}</a>
      <a href="https://wa.me/91${phone}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:12px 18px;border-radius:999px;font-weight:bold">WhatsApp</a>
    </div>
  </div>
  <p style="font-size:12px;color:#6b7280;text-align:center;margin-top:14px">Sent by the enquiry form on shreekrishnaschools.com</p>
</div></body></html>`;

    if (process.env.ENQUIRY_DRY_RUN === '1') return { status: 200, body: { ok: true, dryRun: true, subject: `Admission enquiry: ${child}, ${grade}`, text } };
    const from = process.env.EMAIL_FROM || process.env.SMTP_USER;
    await t.sendMail({
      from: { name: 'SKPS Website', address: from },
      to: process.env.ENQUIRY_TO || SCHOOL_EMAIL,
      subject: `Admission enquiry: ${child}, ${grade} (${campus === 'lkps' ? 'LKPS' : 'Udairamsar'})`,
      text,
      html,
    });
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('enquiry mail failed:', err && err.message);
    return { status: 502, body: { ok: false, message: 'Could not send right now.' } };
  }
}
