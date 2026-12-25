import fs from 'node:fs';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const gif=fs.readFileSync(new URL('./gif.js',import.meta.url),'utf8');
const backend=fs.readFileSync(new URL('./backend-v02.js',import.meta.url),'utf8');
const enhanced=html.replace("let current='amethyst',rolling=false", "let current='amethyst',rolling=false").replace("body:JSON.stringify({skin:current})","body:JSON.stringify({skin:current}),headers:{'Content-Type':'application/json','X-Idempotency-Key':crypto.randomUUID()}").replace("method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({skin:current}),headers:{'Content-Type':'application/json','X-Idempotency-Key':crypto.randomUUID()}","method:'POST',headers:{'Content-Type':'application/json','X-Idempotency-Key':crypto.randomUUID()},body:JSON.stringify({skin:current})");
fs.writeFileSync(new URL('./worker.js',import.meta.url),`let H=${JSON.stringify(enhanced)};\n${gif.replace('export function makeGif','function makeGif')}\n${backend.replace("import { makeGif } from './gif.js';",'')}`);
