import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const root = new URL('../src/', import.meta.url);
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css' };
createServer(async (req, res) => {
  const file = req.url === '/' ? 'index.html' : req.url.replace(/^\//, '');
  try { const data = await readFile(new URL(file, root)); res.writeHead(200, {'Content-Type': types[file.slice(file.lastIndexOf('.'))] || 'application/octet-stream'}); res.end(data); }
  catch { res.writeHead(404); res.end('Not found'); }
}).listen(4173, () => console.log('Carom at http://localhost:4173'));
