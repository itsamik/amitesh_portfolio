import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const dataDir = path.join(rootDir, 'data');
const messagesFile = path.join(dataDir, 'messages.json');

const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

async function handleContact(req, res) {
  let body = '';
  for await (const chunk of req) {
    body += chunk.toString();
    if (body.length > 50_000) {
      return sendJson(res, 413, { ok: false, error: 'Payload too large.' });
    }
  }

  let data;
  try {
    data = JSON.parse(body || '{}');
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload.' });
  }

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const topic = String(data.topic || 'General Conversation').trim();
  const message = String(data.message || '').trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter your name, a valid email address, and a message of at least 10 characters.',
    });
  }

  fs.mkdirSync(dataDir, { recursive: true });
  const existing = fs.existsSync(messagesFile)
    ? JSON.parse(fs.readFileSync(messagesFile, 'utf-8'))
    : [];

  const record = {
    id: `msg_${Date.now()}`,
    name,
    email,
    topic,
    message,
    receivedAt: new Date().toISOString(),
  };

  existing.push(record);
  fs.writeFileSync(messagesFile, JSON.stringify(existing, null, 2), 'utf-8');

  // Optional Resend webhook forwarding when RESEND_API_KEY is configured
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'portfolio@resend.dev',
          to: [process.env.CONTACT_TO_EMAIL],
          subject: `[Portfolio] ${topic} — ${name}`,
          reply_to: email,
          text: `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`,
        }),
      });
      if (!emailRes.ok) {
        return sendJson(res, 200, {
          ok: true,
          mode: 'server-stored',
          id: record.id,
          message: 'Saved securely on the server (email relay returned non-2xx).',
        });
      }
      return sendJson(res, 200, {
        ok: true,
        mode: 'email-sent',
        id: record.id,
        message: 'Message delivered directly to Amitesh.',
      });
    } catch {
      return sendJson(res, 200, {
        ok: true,
        mode: 'server-stored',
        id: record.id,
        message: 'Saved securely on the server.',
      });
    }
  }

  return sendJson(res, 200, {
    ok: true,
    mode: 'server-stored',
    id: record.id,
    message: 'Your inquiry has been stored on the server.',
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/contact' && req.method === 'POST') {
    return handleContact(req, res);
  }

  const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath = path.join(distDir, safePath === '/' ? 'index.html' : safePath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Amitesh Kumar portfolio server listening on http://localhost:${PORT}`);
});
