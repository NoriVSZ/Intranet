// server.js
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import * as entryModule from './dist/server/entry.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const host = process.env.HOST || '0.0.0.0';
const port = parseInt(process.env.PORT, 10) || 3000;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const handler = 
  entryModule.default || 
  entryModule.handler || 
  entryModule.app || 
  entryModule.onRequest || 
  entryModule.default?.default ||
  Object.values(entryModule).find(fn => typeof fn === 'function');

if (!handler || typeof handler !== 'function') {
  console.error('ERROR: No se encontró un handler válido en entry.mjs');
  console.log('Exports disponibles:', Object.keys(entryModule));
  process.exit(1);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${host}:${port}`);
  let pathname = url.pathname;
  
  // Ignorar peticiones de DevTools
  if (pathname.includes('.well-known') || pathname.includes('devtools')) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }
  
  console.log(`[${new Date().toISOString()}] ${req.method} ${pathname}`);
  
  // Servir archivos estáticos
  if (pathname.startsWith('/_astro/') || 
      pathname.startsWith('/scripts/') || 
      extname(pathname)) {
    
    const filePath = join(__dirname, 'dist', 'client', pathname);
    
    try {
      const stats = await stat(filePath);
      if (!stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
      }
      
      const ext = extname(filePath);
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      
      const stream = createReadStream(filePath);
      stream.on('error', (err) => {
        console.error(`Error leyendo archivo ${filePath}:`, err.message);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
      });
      
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000'
      });
      stream.pipe(res);
      return;
    } catch (err) {
      console.log(`Archivo no encontrado: ${filePath}`);
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }
  }
  
  // Pasar a Astro para SSR
  try {
    await handler(req, res);
  } catch (err) {
    console.error('Error en handler de Astro:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal Server Error');
    }
  }
});

server.listen(port, host, () => {
  console.log(`Intranet FACH corriendo en http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
});