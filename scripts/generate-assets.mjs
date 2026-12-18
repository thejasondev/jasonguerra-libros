import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const rawSite =
  process.env.SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'jasonguerra.vercel.app';
const site = (rawSite.startsWith('http') ? rawSite : `https://${rawSite}`).replace(/\/$/, '');
const landing = `${site}/?utm_source=qr&utm_medium=print&utm_campaign=catalogo`;
const target = process.env.QR_URL || landing;

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
await mkdir(publicDir, { recursive: true });

const options = {
  errorCorrectionLevel: 'M',
  margin: 4,
  color: {
    dark: '#0A1E3F',
    light: '#FFFFFF',
  },
};

await QRCode.toFile(join(publicDir, 'qr-catalogo.svg'), target, {
  ...options,
  type: 'svg',
  width: 1024,
});
await QRCode.toFile(join(publicDir, 'qr-catalogo.png'), target, {
  ...options,
  type: 'png',
  width: 1200,
});

console.log(`QR generated → ${target}`);
