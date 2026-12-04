#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataset = JSON.parse(fs.readFileSync(path.join(root, 'data', 'platforms.json'), 'utf8'));

export function monthlyBreakdown(app, orders, orderValue, billing = 'annual', { includeLoyalty = false } = {}) {
  const safeOrders = Math.max(Number(orders) || 0, 0);
  const safeAov = Math.max(Number(orderValue) || 0, 0);
  const gmv = safeOrders * safeAov;

  let base = billing === 'monthly' && app.monthlyBase !== undefined ? app.monthlyBase : app.base;
  let customQuoteNote = '';

  if (app.gmvBrackets) {
    const match = app.gmvBrackets.find(([cap]) => gmv <= cap);
    base = match ? match[1] : (app.overCapBase ?? app.base);
    if (app.customOverGmv && gmv > app.customOverGmv) {
      customQuoteNote = `Custom Enterprise quote over $${(app.customOverGmv / 1000).toFixed(0)}K/mo GMV (floor shown)`;
    }
  } else if (app.orderBrackets) {
    const match = app.orderBrackets.find(([cap]) => safeOrders <= cap);
    const raw = match ? match[1] : app.orderBrackets[app.orderBrackets.length - 1][1];
    base = billing === 'annual' && app.annualDiscount ? raw * (1 - app.annualDiscount) : raw;
  }

  const taxableGmv = app.gmvFreeThreshold ? Math.max(gmv - app.gmvFreeThreshold, 0) : gmv;
  const percentFees = taxableGmv * (app.percent || 0);
  const perTransactionFees = safeOrders * (app.perOrder || 0);
  const loyaltyFees = includeLoyalty && app.loyaltyPerOrder ? safeOrders * app.loyaltyPerOrder : 0;
  const monthly = base + percentFees + perTransactionFees + loyaltyFees;
  const annual = billing === 'annual' && app.annualTotalOverride && percentFees === 0 && perTransactionFees === 0 && loyaltyFees === 0
    ? app.annualTotalOverride
    : monthly * 12;

  return {
    id: app.id,
    name: app.name,
    base: Number(base.toFixed(2)),
    percentFees: Number(percentFees.toFixed(2)),
    perTransactionFees: Number(perTransactionFees.toFixed(2)),
    loyaltyFees: Number(loyaltyFees.toFixed(2)),
    monthly: Number(monthly.toFixed(2)),
    annual: Number(annual.toFixed(2)),
    customQuoteNote,
    source: app.source,
  };
}

function usd(amount) {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}

function parseArgs(argv) {
  const opts = { orders: 5000, aov: 50, billing: 'annual', loyalty: false, format: 'markdown' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--orders') opts.orders = Number(argv[++i]);
    else if (arg === '--aov') opts.aov = Number(argv[++i]);
    else if (arg === '--billing') opts.billing = argv[++i];
    else if (arg === '--loyalty') opts.loyalty = true;
    else if (arg === '--format') opts.format = argv[++i];
    else if (arg === '-h' || arg === '--help') {
      console.log('Usage: node scripts/calculate-tco.js [--orders 5000] [--aov 50] [--billing annual|monthly] [--loyalty] [--format markdown|json|csv]');
      process.exit(0);
    }
  }
  return opts;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opts = parseArgs(process.argv.slice(2));
  const gmv = opts.orders * opts.aov;
  const rows = dataset.platforms.map((app) => monthlyBreakdown(app, opts.orders, opts.aov, opts.billing, { includeLoyalty: opts.loyalty }));
  const chargezenPlus = rows.find((r) => r.id === 'chargezen-plus');

  const enriched = rows.map((row) => ({
    ...row,
    annualDeltaVsChargezenPlus: Number((row.annual - (chargezenPlus?.annual || 0)).toFixed(2)),
  }));

  if (opts.format === 'json') {
    console.log(JSON.stringify({
      checkedDate: dataset.checkedDate,
      orders: opts.orders,
      aov: opts.aov,
      monthlyGmv: gmv,
      billing: opts.billing,
      includeLoyalty: opts.loyalty,
      platforms: enriched,
    }, null, 2));
  } else if (opts.format === 'csv') {
    console.log('id,name,base_monthly,percent_fees_monthly,per_order_fees_monthly,loyalty_fees_monthly,total_monthly,total_annual,annual_delta_vs_chargezen_plus');
    for (const r of enriched) {
      console.log(`${r.id},"${r.name}",${r.base},${r.percentFees},${r.perTransactionFees},${r.loyaltyFees},${r.monthly},${r.annual},${r.annualDeltaVsChargezenPlus}`);
    }
  } else {
    console.log(`### Shopify Subscription App TCO — ${opts.orders.toLocaleString('en-US')} Orders/Mo @ $${opts.aov} AOV ($${gmv.toLocaleString('en-US')}/mo GMV, ${opts.billing} billing${opts.loyalty ? ', incl. Loop loyalty fees' : ''})`);
    console.log('');
    console.log('| Platform | Base/Mo | % GMV Fee/Mo | Per-Order/Mo | Total/Mo | Total/Year | Delta vs. Chargezen Plus |');
    console.log('|---|---:|---:|---:|---:|---:|---:|');
    for (const r of enriched) {
      const delta = r.annualDeltaVsChargezenPlus === 0 ? '$0' : `${r.annualDeltaVsChargezenPlus > 0 ? '+' : '-'}${usd(Math.abs(r.annualDeltaVsChargezenPlus))}`;
      const suffix = r.customQuoteNote ? '*' : '';
      console.log(`| ${r.name}${suffix} | ${usd(r.base)} | ${usd(r.percentFees)} | ${usd(r.perTransactionFees + r.loyaltyFees)} | ${usd(r.monthly)} | **${usd(r.annual)}** | ${delta} |`);
    }
  }
}
