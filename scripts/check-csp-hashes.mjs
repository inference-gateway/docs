import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST_DIR = '.vitepress/dist';
const INLINE_SCRIPT =
  /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g;

/** Lists every built HTML file under the given directory. */
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/** Returns the CSP source token for an inline script body. */
function scriptHash(body) {
  return `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
}

const headers = readFileSync(join(DIST_DIR, '_headers'), 'utf8');
const missing = new Set();
for (const file of htmlFiles(DIST_DIR)) {
  for (const [, body] of readFileSync(file, 'utf8').matchAll(INLINE_SCRIPT)) {
    const hash = scriptHash(body);
    if (!headers.includes(hash)) missing.add(hash);
  }
}

if (missing.size > 0) {
  console.error(
    `Inline scripts not allowed by the CSP in public/_headers. Add to script-src:\n${[...missing].join('\n')}`
  );
  process.exit(1);
}
console.log('All inline scripts are allowed by the CSP in public/_headers.');
