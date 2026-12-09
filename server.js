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

function removeBetween(source, startMarker, endMarker, includeEnd = false) {
  const start = source.indexOf(startMarker);
  if (start === -1) return source;
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (end === -1) return source;
  return source.slice(0, start) + source.slice(includeEnd ? end + endMarker.length : end);
}

function transformSharedLib(body) {
  // 1. Remove Map (framer-1qmroij) and RSVP (framer-d56a27) JSX blocks from Content Group Location
  body = removeBetween(
    body,
    '/*#__PURE__*/ p(D.div,{className:`framer-1qmroij`,"data-framer-name":`Map`',
    '/*#__PURE__*/ m(L,{breakpoint:x,overrides:{aDEHqVXFQ:{background:{alt:``,fit:`fill`,intrinsicHeight:3169,intrinsicWidth:2560',
    false
  );

  // 2. Remove Map (Af/jf) and RSVP (Rf/zf) code component definitions and font registrations
  body = removeBetween(body, 'function Af(e){', 'function Mf(e,t,n){', false);
  body = removeBetween(body, 'function Rf(e){', 'var Bf,Vf,Hf;function Uf(){', false);
  body = body
    .replace('jf(),', '')
    .replace('zf(),', '')
    .replace('Mm=M(Af),Nm=M(Rf),', '')
    .replace('...Mm,...Nm,', '');

  // 3. Remove unused Map & RSVP CSS rules from embedded Framer stylesheet
  body = body
    .replace(/,\s*\.framer-U9Z1L \.framer-4q8m6c/g, '')
    .replace(/\.framer-U9Z1L \.framer-(1qmroij|4q8m6c|1yuwav3-container|d56a27|1jvdfys-container|q5h9yi|1o61imk)(\s*,\s*\.framer-U9Z1L \.framer-(q5h9yi|1o61imk))?\s*\{[^}]*\}/g, '');

  return body;
}

function transformSearchIndex(body) {
  try {
    const data = JSON.parse(body);
    const removedPhrases = new Set([
      'Looking forward to see you',
      'Please confirm your presence',
    ]);
    for (const entry of Object.values(data)) {
      if (entry && Array.isArray(entry.p)) {
        entry.p = entry.p.filter((text) => !removedPhrases.has(text));
      }
    }
    return JSON.stringify(data);
  } catch {
    return body;
  }
}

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
      if (file.startsWith('shared-lib.')) {
        body = transformSharedLib(body);
      } else if (file.startsWith('searchIndex-')) {
        body = transformSearchIndex(body);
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
