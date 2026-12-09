import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
]);

app.use((req, res, next) => {
  if (BLOCKED_PATHS.has(req.path) || req.path.startsWith('/node_modules')) {
    return res.status(404).end();
  }
  next();
});

const FRAMER_SITE_BASE = 'https://framerusercontent.com/sites/3usCmzLrz3xHMwnjbLYLVk/';
const ALLOWED_FRAMER_FILE = /^[A-Za-z0-9._@-]+\.(mjs|js|json)$/;
const TEXT_REPLACEMENTS = [
  [/\bAkash\b/g, 'Someel'],
];
const bundleCache = new Map();

app.get('/framer-site/:file', async (req, res) => {
  const { file } = req.params;
  if (!ALLOWED_FRAMER_FILE.test(file) || file.includes('..')) {
    return res.status(400).end();
  }

  const contentType = file.endsWith('.json')
    ? 'application/json; charset=utf-8'
    : 'application/javascript; charset=utf-8';

  try {
    let body = bundleCache.get(file);
    if (body === undefined) {
      const upstream = await fetch(`${FRAMER_SITE_BASE}${encodeURIComponent(file)}`);
      if (!upstream.ok) {
        return res.status(upstream.status).end();
      }
      body = await upstream.text();
      for (const [pattern, replacement] of TEXT_REPLACEMENTS) {
        body = body.replace(pattern, replacement);
      }
      bundleCache.set(file, body);
    }
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'no-cache');
    return res.send(body);
  } catch (err) {
    console.error(`Failed to load Framer bundle ${file}:`, err);
    return res.status(502).end();
  }
});

app.use(express.static(__dirname));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
