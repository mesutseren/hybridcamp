import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import {
  calculateOlympicPlates,
  estimateOneRepMax,
  kgToLb,
  lbToKg,
} from '../src/utils/units.ts';
import { getHeartRateZone, parseHeartRateMeasurement } from '../src/utils/bluetoothHr.ts';

const ROOT = resolve('.');

function read(relPath) {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

function collectFiles(dir, exts) {
  const results = [];
  for (const entry of readdirSync(join(ROOT, dir))) {
    const rel = join(dir, entry);
    const full = join(ROOT, rel);
    if (statSync(full).isDirectory()) {
      results.push(...collectFiles(rel, exts));
    } else if (exts.some((ext) => rel.endsWith(ext))) {
      results.push(rel);
    }
  }
  return results;
}

function collectBuiltinMovementIds() {
  const base = read('src/data/movements.ts');
  const extra = read('src/data/movementsExpansion.ts');
  const ids = [];
  for (const content of [base, extra]) {
    for (const m of content.matchAll(/\n {2}\{\r?\n {4}id: '([^']+)'/g)) {
      ids.push(m[1]);
    }
  }
  return ids;
}

test('units: kg <-> lb conversions, 1RM formula and plate DoS guard', () => {
  assert.equal(kgToLb(100), 220);
  assert.equal(lbToKg(220), 100);
  assert.equal(estimateOneRepMax(100, 1), 100);
  assert.ok(estimateOneRepMax(100, 5) > 110);

  const plates100 = calculateOlympicPlates(100, 20);
  assert.equal(plates100.achievableTotalKg, 100);
  assert.equal(plates100.perSideWeightKg, 40);
  assert.deepEqual(
    plates100.platesPerSide.map((p) => p.weightKg),
    [25, 15]
  );

  // 500 kg üst sınırı DoS koruması
  const clamped = calculateOlympicPlates(999999, 20);
  assert.ok(clamped.achievableTotalKg <= 500);

  const zero = calculateOlympicPlates(0, 20);
  assert.equal(zero.platesPerSide.length, 0);
});

test('bluetoothHr: parses 8-bit and 16-bit GATT packets and computes HR zones', () => {
  const pkt8 = new DataView(new Uint8Array([0x00, 148]).buffer);
  assert.equal(parseHeartRateMeasurement(pkt8), 148);

  const pkt16 = new DataView(new Uint8Array([0x01, 0xbc, 0x00]).buffer);
  assert.equal(parseHeartRateMeasurement(pkt16), 188);

  assert.equal(getHeartRateZone(100, 200).zone, 1);
  assert.equal(getHeartRateZone(150, 200).zone, 3);
  assert.equal(getHeartRateZone(185, 200).zone, 5);
});

test('data integrity: 40 unique movements and 0 broken movement references', () => {
  const movementIds = collectBuiltinMovementIds();
  assert.equal(movementIds.length, 40);
  const idSet = new Set(movementIds);
  assert.equal(idSet.size, 40);

  const filesToCheck = [
    'src/data/workouts.ts',
    'src/data/programs.ts',
    'src/data/mobility.ts',
  ];
  for (const rel of filesToCheck) {
    const content = read(rel);
    for (const m of content.matchAll(/movementId:\s*'([^']+)'/g)) {
      assert.ok(idSet.has(m[1]), `Kırık movementId "${m[1]}" (${rel})`);
    }
    for (const m of content.matchAll(/alternativeMovementId:\s*'([^']+)'/g)) {
      assert.ok(idSet.has(m[1]), `Kırık alternativeMovementId "${m[1]}" (${rel})`);
    }
  }
});

test('service worker preserves RehApp caches and skips video Range requests', () => {
  const sw = read('public/sw.js');
  assert.ok(sw.includes("k.startsWith('hybrid-camp-')"));
  assert.ok(sw.includes("event.request.headers.has('range')"));
  assert.ok(sw.includes('PRECACHE_ALL'));
});

test('repository uses isolated hybridcamp_app_v1_ keys without wodforge_v1_', () => {
  const repo = read('src/storage/repository.ts');
  assert.equal(repo.includes('wodforge_v1_'), false, 'Eski wodforge_v1_ öneki kaldırılmalı');
  for (const key of [
    'hybridcamp_app_v1_preferences',
    'hybridcamp_app_v1_logs',
    'hybridcamp_app_v1_prs',
    'hybridcamp_app_v1_custom_wods',
    'hybridcamp_app_v1_coach_videos',
    'hybridcamp_app_v1_demos_seeded',
    'hybridcamp_app_v1_custom_movements',
    'hybridcamp_app_v1_program_progress',
    'hybridcamp_app_v1_mobility_progress',
    'hybridcamp_app_v1_personal_biometrics',
  ]) {
    assert.ok(repo.includes(key), `Eksik localStorage anahtarı: ${key}`);
  }
});

test('all static TSX className tokens exist in src/index.css', () => {
  const css = read('src/index.css');
  const cssClasses = new Set([...css.matchAll(/\.([a-zA-Z0-9_-]+)/g)].map((m) => m[1]));
  const tsxFiles = collectFiles('src', ['.tsx']);

  for (const rel of tsxFiles) {
    const txt = read(rel);
    for (const m of txt.matchAll(/className="([^"]+)"/g)) {
      for (const cls of m[1].split(/\s+/).filter(Boolean)) {
        assert.ok(cssClasses.has(cls), `Tanımsız CSS sınıfı "${cls}" (${rel})`);
      }
    }
  }
});

test('trademark constraint: zero forbidden occurrences across tracked source and public files', () => {
  const forbidden = ['cross', 'fit'].join('');
  const re = new RegExp(forbidden, 'i');
  const targets = [
    ...collectFiles('src', ['.ts', '.tsx', '.css']),
    ...collectFiles('public', ['.js', '.webmanifest', '.svg']),
    ...collectFiles('templates', ['.csv', '.json']),
    ...collectFiles('.github', ['.yml']),
    'index.html',
    'package.json',
    'README.md',
  ];

  for (const rel of targets) {
    const txt = read(rel);
    assert.equal(re.test(txt), false, `Ticari marka kısıtı ihlali: ${rel}`);
  }
});
