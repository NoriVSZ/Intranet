// server.js
import { createServer } from 'node:http';
import * as entryModule from './dist/server/entry.mjs';

const host = process.env.HOST || '0.0.0.0';
const port = parseInt(process.env.PORT, 10) || 3000;

// Intenta encontrar el handler probando nombres comunes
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

const server = createServer(handler);

server.listen(port, host, () => {
  console.log(`Intranet FACH corriendo en http://${host === '0.0.0.0' ? 'localhost' : host}:${port}`);
});