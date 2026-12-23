import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { demo, importCSV } from '../src/core.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const html = read('index.html');
const app = read('src/app.mjs');

test('all DOM lookup IDs correspond to unique HTML elements', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, id] of app.matchAll(/\$\('([^']+)'\)/g)) {
    assert.ok(ids.includes(id), `Missing ID: ${id}`);
  }
});

test('HTML loads only existing local scripts, styles, and examples', () => {
  for (const [, href] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    assert.doesNotMatch(href, /^(?:[a-z]+:|\/\/)/i);
    assert.ok(existsSync(new URL(href, root)), `Missing asset: ${href}`);
  }
  assert.match(html, /script-src 'self'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /object-src 'none'/);
  assert.doesNotMatch(app, /\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/);
});

test('downloadable CSV matches the synthetic demo and contains no real inventory', () => {
  const sample = importCSV(read('examples/demo.csv'));
  assert.deepEqual(sample, demo);
  assert.ok(sample.every((item) => item.location.startsWith('DEMO-') && item.notes === '合成示範資料'));
});
