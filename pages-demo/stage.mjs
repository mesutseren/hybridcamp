// Publish the tested, device-only snapshot. The original app still builds separately.
import { readFileSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./dist/', import.meta.url));
const worker = readFileSync(resolve(source, 'sw.js'), 'utf8');
const ledger = worker.match(/^const OFFLINE_FILES = (\[.*\]);$/m);
if (!ledger || worker.includes('hybridcamp-result-delivery')) throw new Error('Expected static demo worker');
const files = JSON.parse(ledger[1]);
if (!files.some(file => file.path === 'index.html')) throw new Error('Missing demo shell');
for (const { path, integrity } of files) {
  const file = resolve(source, decodeURIComponent(path));
  if (!file.startsWith(resolve(source) + sep)) throw new Error('Invalid demo path');
  const hash = createHash('sha256').update(readFileSync(file)).digest('base64');
  if (integrity !== 'sha256-' + hash) throw new Error('Asset mismatch: ' + path);
}
if (existsSync('dist')) throw new Error('Use a clean output directory to stage the Pages release.');
cpSync(source, 'dist', { recursive: true, errorOnExist: true, force: false });
console.log('Hybrid Camp Pages demo verified', files.length);
