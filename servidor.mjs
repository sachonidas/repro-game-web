// Servidor local para ChipQuest — `node servidor.mjs` y abre http://localhost:8080
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('.', import.meta.url));
const PUERTO = process.env.PORT || 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.png':  'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
};

createServer(async (req, res) => {
  let ruta = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  ruta = ruta.replace(/\.\./g, '');   // evita salirse de la carpeta
  try {
    const datos = await readFile(join(RAIZ, ruta));
    res.writeHead(200, { 'Content-Type': MIME[extname(ruta)] || 'application/octet-stream' });
    res.end(datos);
  } catch {
    res.writeHead(404); res.end('No encontrado');
  }
}).listen(PUERTO, () => console.log(`🎮 ChipQuest corriendo en  http://localhost:${PUERTO}`));
