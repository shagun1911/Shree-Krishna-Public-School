import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// In `npm run dev`, answer POST /api/enquiry the same way the Vercel function does,
// using the SMTP settings from .env.local (never committed).
function enquiryApi() {
  return {
    name: 'enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
        let raw = '';
        for await (const chunk of req) { raw += chunk; if (raw.length > 20_000) break; }
        let body = {};
        try { body = JSON.parse(raw || '{}'); } catch { /* ignore */ }
        const { handleEnquiry } = await server.ssrLoadModule('/api/_enquiry.js');
        const out = await handleEnquiry(body, req.socket.remoteAddress);
        res.statusCode = out.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(out.body));
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [react(), enquiryApi()],
    ssr: { noExternal: ['react-icons'] }, // its files can't be loaded by Node as they are
    server: {
      port: 3000,
      open: true,
      host: true, // Allow external access (helpful for testing on iPad)
    },
    build: {
      target: 'es2015',
      cssTarget: 'chrome61', // Better support for older Safari
    },
  };
})
