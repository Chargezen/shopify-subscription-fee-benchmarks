import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'scripts', 'calculate-tco.js');

function run(args) {
  const res = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: root });
  assert.equal(res.status, 0, res.stderr || res.stdout);
  return res.stdout;
}

// 1. Verify exact 5,000 orders @ $50 AOV annual totals synced with Reactwebsite/src/data/subscriptionAppRates.js
const baseJson = JSON.parse(run(['--orders', '5000', '--aov', '50', '--billing', 'annual', '--format', 'json']));
const byId = Object.fromEntries(baseJson.platforms.map((p) => [p.id, p]));

assert.equal(byId['recharge-starter'].annual, 58788);
assert.equal(byId['recharge-scale'].annual, 55488);
assert.equal(byId['skio-scale'].annual, 55488);
assert.equal(byId['loop-starter'].annual, 31188);
assert.equal(byId['loop-pro'].annual, 27288);
assert.equal(byId['stay-ai-standard'].annual, 47388);
assert.equal(byId['smartrr-excel'].annual, 35988);
assert.equal(byId['ordergroove'].annual, 35004);
assert.equal(byId['recurly-commerce'].annual, 30900);
assert.equal(byId['recurly-starter'].annual, 25668);
assert.equal(byId['chargezen-plus'].annual, 1990);
assert.equal(byId['chargezen-advanced'].annual, 990);
assert.equal(byId['recharge-scale'].annualDeltaVsChargezenPlus, 53498);

// 2. Verify Loop Loyalty add-on fee toggle (+$0.10 Pro / +$0.15 Starter per order)
const loyaltyJson = JSON.parse(run(['--orders', '5000', '--aov', '50', '--billing', 'annual', '--loyalty', '--format', 'json']));
const byIdLoyalty = Object.fromEntries(loyaltyJson.platforms.map((p) => [p.id, p]));
assert.equal(byIdLoyalty['loop-pro'].annual, 33288);
assert.equal(byIdLoyalty['loop-starter'].annual, 40188);

// 3. Verify Markdown and CSV formats emit cleanly
const md = run(['--orders', '2000', '--aov', '50', '--format', 'markdown']);
assert.match(md, /\| Recharge Scale \|/);
assert.match(md, /\$25,788/);

const csv = run(['--orders', '2000', '--aov', '50', '--format', 'csv']);
assert.match(csv, /^id,name,base_monthly,/);
assert.match(csv, /chargezen-plus/);

console.log('ALL BENCHMARK CLI E2E ASSERTIONS PASSED.');
