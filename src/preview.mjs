// Local preview of ./dist with the security headers and byte ranges Vercel serves.
//   node src/build.mjs && node src/preview.mjs   → http://localhost:4173/fr/
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const PORT = Number(process.env.PORT) || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
const { headers: rules } = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
// HTTPS-only directives make no sense on http://localhost
const HEADERS = Object.fromEntries(rules.find(r => r.source === '/(.*)').headers
  .filter(h => h.key !== 'Strict-Transport-Security')
  .map(h => [h.key, h.value.replace(/;\s*upgrade-insecure-requests/, '')]));

http.createServer((req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
  let file = path.join(DIST, rel);
  if (file !== DIST && !file.startsWith(DIST + path.sep)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!rel.endsWith('/')) { res.writeHead(308, { Location: rel + '/' }).end(); return; }
    file = path.join(file, 'index.html');
  }
  const found = fs.existsSync(file);
  if (!found) file = path.join(DIST, '404.html');
  const size = fs.statSync(file).size;
  const head = { ...HEADERS, 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  const m = found && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (m && (m[1] || m[2])) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
    fs.createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(found ? 200 : 404, { ...head, 'Content-Length': size });
  if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
}).listen(PORT, 'localhost', () => console.log(`Preview: http://localhost:${PORT}/fr/ · http://localhost:${PORT}/en/`));
