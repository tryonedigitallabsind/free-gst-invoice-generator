// Small local server for trying the tool and for the browser tests. GitHub Pages does not use it.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
http.createServer((req, res) => {
  const name = path.basename(req.url.split('?')[0]) || 'index.html', type = TYPES[path.extname(name)];
  if (!type) { res.writeHead(404); return res.end(); }
  fs.readFile(path.join(__dirname, name), (err, data) => { res.writeHead(err ? 404 : 200, { 'Content-Type': type }); res.end(err ? '' : data); });
}).listen(4173, '127.0.0.1');
