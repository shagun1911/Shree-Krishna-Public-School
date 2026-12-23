import { handleEnquiry } from './_enquiry.js';

// Vercel serverless function: POST /api/enquiry
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const { status, body } = await handleEnquiry(req.body, ip);
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}
