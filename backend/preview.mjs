// Minimal local server for _site/.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'],
  '/lib.js': ['lib.js', 'text/javascript'],
  '/data/messages.json': ['data/messages.json', 'application/json'],
};

createServer(async (req, res) => {
  const hit = files[req.url.split('?')[0]];
  if (!hit) return res.writeHead(404).end('Niet gevonden');
  res.writeHead(200, { 'Content-Type': `${hit[1]}; charset=utf-8` });
  res.end(await readFile(new URL(`../_site/${hit[0]}`, import.meta.url)));
}).listen(8080, '127.0.0.1', () => console.log('http://localhost:8080'));
