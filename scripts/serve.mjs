import http from 'node:http';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.jpg':'image/jpeg', '.mp3':'audio/mpeg', '.mp4':'video/mp4', '.webm':'video/webm', '.css':'text/css', '.mjs':'text/javascript', '.json':'application/json', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.ttf':'font/ttf', '.woff2':'font/woff2', '.pdf':'application/pdf' };
const server = http.createServer(async (req, res) => {
  try {
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (route === '/original' || route === '/original/') {
      res.writeHead(308, { Location: '/original.html' + new URL(req.url, 'http://localhost').search }); res.end(); return;
    }
    const buildingAlias = ['/', '/index.html'].includes(route) || route === '/docs/redesign/ideation/round3/rooms.html' || route === '/v2';
    const resource = buildingAlias ? '/v2/index.html' : route.endsWith('/') ? route + 'index.html' : route;
    const file = path.resolve(root, '.' + resource);
    if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
    const info = await stat(file);
    if (!info.isFile()) throw new Error('not a file');
    const headers = {
      'Content-Type': types[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'Content-Length': info.size,
      'Accept-Ranges': 'bytes',
    };
    // Native movie seeking asks for one byte range. Ignore unrecognised range units.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    let slice;
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
      if (start > end) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + info.size });
        res.end();
        return;
      }
      slice = { start, end };
      headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + info.size;
      headers['Content-Length'] = end - start + 1;
    }
    res.writeHead(slice ? 206 : 200, headers);
    if (req.method === 'HEAD') return res.end();
    const stream = createReadStream(file, slice);
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  } catch { res.writeHead(404, { 'Content-Type':'text/plain' }); res.end('Not found'); }
});
const port = Number(process.env.PORT || 4175);
server.listen(port, '127.0.0.1', () => console.log('Local: http://127.0.0.1:' + server.address().port));
