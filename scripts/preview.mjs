// Development preview for the standalone site. Only public page files on loopback.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.md': 'text/plain',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};
const server = createServer(async (req, res) => {
  const fail = () => res.writeHead(404).end();
  try {
    const name = new URL(req.url, 'http://localhost').pathname
      .slice(1)
      .replace(/(^|\/)$/, '$1index.html');
    if (
      !['GET', 'HEAD'].includes(req.method) ||
      !/^((en\/)?(prints\/[a-z]+\/)?index\.html|assets\/(covers\/)?[\w.-]+|data\/\w+\.json|[A-Z_]+\.md|sitemap\.xml|robots\.txt|LICENSE)$/.test(
        name,
      )
    )
      return fail();
    const bytes = await readFile(root + name);
    res.writeHead(200, {
      'Content-Type': (mime[extname(name)] || 'text/plain') + ';charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(bytes);
  } catch {
    fail();
  }
});
server.listen(49363, '127.0.0.1', () => console.log('Astra Gallery preview http://127.0.0.1:49363/'));
