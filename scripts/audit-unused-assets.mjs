#!/usr/bin/env node
/**
 * Reports public image assets that are not referenced from source or content data.
 * Read-only by default: pass --delete to remove confirmed-unused files.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const scanRoots = ['src', 'public'].map((p) => path.join(root, p));
const textExtensions = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.css', '.html']);
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.gif']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(publicDir);
const publicAssets = files.map((file) => ({
  file,
  rel: '/' + path.relative(publicDir, file).split(path.sep).join('/'),
}));
const referenced = new Set();
for (const file of walk(root).filter((f) => textExtensions.has(path.extname(f).toLowerCase()))) {
  if (!file.startsWith(path.join(root, 'src')) && !file.startsWith(publicDir)) continue;
  if (file.includes(`${path.sep}node_modules${path.sep}`) || file.includes(`${path.sep}.next${path.sep}`)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const asset of publicAssets) {
    if (text.includes(asset.rel)) referenced.add(asset.rel);
  }
}

const extraRefsFile = process.env.ASSET_REFS_FILE;
if (extraRefsFile && fs.existsSync(extraRefsFile)) {
  for (const ref of JSON.parse(fs.readFileSync(extraRefsFile, 'utf8'))) {
    if (typeof ref === 'string') referenced.add(ref);
  }
}

const unused = files
  .filter((f) => imageExtensions.has(path.extname(f).toLowerCase()))
  .map((f) => ({ file: f, rel: '/' + path.relative(publicDir, f).split(path.sep).join('/'), size: fs.statSync(f).size }))
  .filter((f) => !referenced.has(f.rel))
  .sort((a, b) => b.size - a.size);

const total = unused.reduce((sum, f) => sum + f.size, 0);
console.log(JSON.stringify({ unusedCount: unused.length, unusedBytes: total, unusedMB: +(total / 1048576).toFixed(1), unused }, null, 2));

if (process.argv.includes('--delete')) {
  for (const f of unused) fs.rmSync(f.file);
  console.log(`Deleted ${unused.length} files (${(total / 1048576).toFixed(1)} MB).`);
}
