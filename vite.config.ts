import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

function localContactApiPlugin() {
  const handleRequest = (req: any, res: any, next: any) => {
    if (req.url === '/api/contact' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk: Buffer) => {
        body += chunk.toString();
        if (body.length > 50_000) {
          res.statusCode = 413;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Payload too large.' }));
          req.destroy();
        }
      });
      req.on('end', () => {
        try {
          const data = JSON.parse(body || '{}');
          const name = String(data.name || '').trim();
          const email = String(data.email || '').trim();
          const topic = String(data.topic || '').trim();
          const message = String(data.message || '').trim();
          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

          if (!name || !emailOk || !message || message.length < 10) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                error: 'Please provide your name, a valid email, and a short message (10+ characters).',
              })
            );
            return;
          }

          const dataDir = path.resolve(process.cwd(), 'data');
          fs.mkdirSync(dataDir, { recursive: true });
          const filePath = path.join(dataDir, 'messages.json');
          const existing = fs.existsSync(filePath)
            ? JSON.parse(fs.readFileSync(filePath, 'utf-8'))
            : [];

          const record = {
            id: `msg_${Date.now()}`,
            name,
            email,
            topic: topic || 'General Conversation',
            message,
            receivedAt: new Date().toISOString(),
          };
          existing.push(record);
          fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8');

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: true,
              mode: 'server-stored',
              id: record.id,
              message: 'Your message has been saved and logged on the server.',
            })
          );
        } catch {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Invalid request format.' }));
        }
      });
      return;
    }
    next();
  };

  return {
    name: 'local-contact-api',
    configureServer(server: any) {
      server.middlewares.use(handleRequest);
    },
    configurePreviewServer(server: any) {
      server.middlewares.use(handleRequest);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localContactApiPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
