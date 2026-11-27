// Serve the site locally for play-testing: node serve.ts, then open
// http://localhost:8080 (app/ at the server root).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'app');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
const port = Number(process.env.PORT ?? 8124);

createServer(async (req, res) => {
  const path = req.url.split('?')[0].split('#')[0] || '/';
  const file = path === '/' ? '/index.html' : path;
  try {
    const body = await readFile(join(root, file));
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
}).listen(port, () => console.log(`Bargain Beacon on http://localhost:${port}`));
