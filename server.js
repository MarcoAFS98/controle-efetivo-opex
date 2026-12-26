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
  ['/version.json', { file: 'version.json', type: 'application/json; charset=utf-8' }],
  ['/sw.js', { file: 'sw.js', type: 'application/javascript; charset=utf-8' }],
  ['/icon-192.png', { file: 'icon-192.png', type: 'image/png' }],
  ['/icon-512.png', { file: 'icon-512.png', type: 'image/png' }],
  ['/icon-maskable-512.png', { file: 'icon-maskable-512.png', type: 'image/png' }],
  ['/Modelo_Feriados_Pontes.csv', { file: 'Modelo_Feriados_Pontes.csv', type: 'text/csv; charset=utf-8' }],
  ['/firebase-applet-config.json', { file: 'firebase-applet-config.json', type: 'application/json; charset=utf-8' }],
  ['/privacidade.html', { file: 'privacidade.html', type: 'text/html; charset=utf-8' }],
  ['/termos.html', { file: 'termos.html', type: 'text/html; charset=utf-8' }],
  ['/apresentacao.html', { file: 'apresentacao.html', type: 'text/html; charset=utf-8' }],
  ['/sobre.html', { file: 'sobre.html', type: 'text/html; charset=utf-8' }],
  ['/funcionalidades.html', { file: 'funcionalidades.html', type: 'text/html; charset=utf-8' }],
  ['/ajuda.html', { file: 'ajuda.html', type: 'text/html; charset=utf-8' }],
  ['/versoes.html', { file: 'versoes.html', type: 'text/html; charset=utf-8' }],
  ['/assets/css/tokens.css', { file: 'assets/css/tokens.css', type: 'text/css; charset=utf-8' }],
  ['/assets/css/components.css', { file: 'assets/css/components.css', type: 'text/css; charset=utf-8' }],
  ['/assets/css/public.css', { file: 'assets/css/public.css', type: 'text/css; charset=utf-8' }],
  ['/assets/data/institucional.js', { file: 'assets/data/institucional.js', type: 'application/javascript; charset=utf-8' }],
  ['/assets/js/institutional.js', { file: 'assets/js/institutional.js', type: 'application/javascript; charset=utf-8' }],
  ['/assets/design-system-demo.html', { file: 'assets/design-system-demo.html', type: 'text/html; charset=utf-8' }],
  ['/assets/apresentacao/hero.jpg', { file: 'assets/apresentacao/hero.jpg', type: 'image/jpeg' }],
  ['/assets/apresentacao/equipe.jpg', { file: 'assets/apresentacao/equipe.jpg', type: 'image/jpeg' }],
  ['/assets/apresentacao/rotina.jpg', { file: 'assets/apresentacao/rotina.jpg', type: 'image/jpeg' }],
  ['/assets/apresentacao/nuvem.jpg', { file: 'assets/apresentacao/nuvem.jpg', type: 'image/jpeg' }],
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
    if (req.path === '/version.json' || req.path === '/sw.js') {
      res.set('Cache-Control', 'no-store');
    } else if (
      req.path === '/index.html' ||
      req.path === '/' ||
      req.path === '/firebase-applet-config.json' ||
      req.path === '/privacidade.html' ||
      req.path === '/termos.html' ||
      req.path === '/apresentacao.html' ||
      req.path === '/sobre.html' ||
      req.path === '/funcionalidades.html' ||
      req.path === '/ajuda.html' ||
      req.path === '/versoes.html' ||
      req.path === '/assets/design-system-demo.html' ||
      req.path === '/assets/css/tokens.css' ||
      req.path === '/assets/css/components.css' ||
      req.path === '/assets/css/public.css' ||
      req.path === '/assets/data/institucional.js' ||
      req.path === '/assets/js/institutional.js' ||
      req.path === '/manifest.webmanifest' ||
      req.path.startsWith('/icon-')
    ) {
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
