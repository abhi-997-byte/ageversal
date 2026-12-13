import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITEMAP_PATHS = [
  '/',
  '/age-and-birthday/',
  '/age-calculator/',
  '/birthday-countdown/',
  '/age-difference/',
  '/age-on-date/',
  '/pet-age-calculator/',
  '/date-calculators/',
  '/date-calculators/date-difference/',
  '/date-calculators/days-between/',
  '/date-calculators/weeks-between/',
  '/date-calculators/add-days/',
  '/date-calculators/subtract-days/',
  '/date-calculators/leap-year/',
  '/date-calculators/time-duration/',
  '/date-calculators/days-until/',
  '/date-calculators/business-days/',
  '/date-calculators/weekday-finder/',
  '/life-milestones/',
  '/life-statistics/',
  '/day-of-birth/',
  '/all-tools/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/terms-of-use/',
];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  // SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // SEO: sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const today = new Date().toISOString().split('T')[0];
    const urls = SITEMAP_PATHS.map(
      (p) =>
        `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    ).join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AgeVersal server listening on http://localhost:${PORT}`);
  });
}

startServer();
