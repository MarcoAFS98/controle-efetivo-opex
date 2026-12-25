import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const PUBLIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/manifest.webmanifest', { file: 'manifest.webmanifest', type: 'application/manifest+json; charset=utf-8' }],
  ['/manifest-classic.webmanifest', { file: 'manifest-classic.webmanifest', type: 'application/manifest+json; charset=utf-8' }],
  ['/sw.js', { file: 'sw.js', type: 'application/javascript; charset=utf-8' }],
  ['/icon-192.png', { file: 'icon-192.png', type: 'image/png' }],
  ['/icon-512.png', { file: 'icon-512.png', type: 'image/png' }],
  ['/icon-maskable-512.png', { file: 'icon-maskable-512.png', type: 'image/png' }],
  ['/icon-classic-192.png', { file: 'icon-classic-192.png', type: 'image/png' }],
  ['/icon-classic-512.png', { file: 'icon-classic-512.png', type: 'image/png' }],
  ['/icon-classic-maskable-512.png', { file: 'icon-classic-maskable-512.png', type: 'image/png' }],
  ['/Modelo_Feriados_Pontes.csv', { file: 'Modelo_Feriados_Pontes.csv', type: 'text/csv; charset=utf-8' }],
  ['/firebase-applet-config.json', { file: 'firebase-applet-config.json', type: 'application/json; charset=utf-8' }],
  ['/privacidade.html', { file: 'privacidade.html', type: 'text/html; charset=utf-8' }],
  ['/termos.html', { file: 'termos.html', type: 'text/html; charset=utf-8' }],
  ['/vendor/apexcharts.min.js', { file: 'vendor/apexcharts.min.js', type: 'application/javascript; charset=utf-8' }],
  ['/vendor/sweetalert2.all.min.js', { file: 'vendor/sweetalert2.all.min.js', type: 'application/javascript; charset=utf-8' }],
]);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }
  const entry = PUBLIC_FILES.get(req.path);
  if (entry) {
    res.type(entry.type);
    if (req.path === '/sw.js' || req.path === '/index.html' || req.path === '/' || req.path === '/firebase-applet-config.json' || req.path === '/privacidade.html' || req.path === '/termos.html' || req.path === '/manifest.webmanifest' || req.path === '/manifest-classic.webmanifest' || req.path.startsWith('/icon-')) {
      res.set('Cache-Control', 'no-cache');
    }
    return res.sendFile(path.join(__dirname, entry.file));
  }

  if (req.accepts('html') && !path.extname(req.path)) {
    res.type('text/html; charset=utf-8');
    res.set('Cache-Control', 'no-cache');
    return res.sendFile(path.join(__dirname, 'index.html'));
  }

  return res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Escala360 running at http://${HOST}:${PORT}`);
});
