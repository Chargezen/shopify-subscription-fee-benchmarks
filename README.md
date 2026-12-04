# shopify-subscription-fee-benchmarks

Open, auditable JSON + Markdown fee benchmark dataset and zero-dependency CLI TCO calculator covering **10 Shopify subscription platforms** — verified December 3, 2026 against primary vendor pricing pages.

- Interactive browser calculator (zero registration): **[chargezen.com/tools/recharge-cost-calculator](https://chargezen.com/tools/recharge-cost-calculator)**
- Free browser CSV migration pre-flight validator: **[chargezen.com/tools/recharge-migration-csv-validator](https://chargezen.com/tools/recharge-migration-csv-validator)**
- Full benchmark tables: **[BENCHMARKS.md](BENCHMARKS.md)**
- Machine-readable source of truth: **[data/platforms.json](data/platforms.json)**

---

## Quick Start

Requires Node.js 18+ (zero external dependencies).

```bash
# Default 5,000 orders/mo @ $50 AOV Markdown table
node scripts/calculate-tco.js

# Custom store volume with Loop loyalty-order fee included, output as CSV for CFO sheets
node scripts/calculate-tco.js --orders 3000 --aov 65 --billing annual --loyalty --format csv

# JSON output for downstream apps, microsites, or research scripts
node scripts/calculate-tco.js --orders 5000 --aov 50 --format json
```

## Verification

```bash
npm test
```

Runs `scripts/calculate-tco.js` end-to-end across benchmark volumes and asserts every published platform total matches `data/platforms.json` and `Reactwebsite/src/data/subscriptionAppRates.js`.

## Contributing Pricing Updates

Spot a pricing change on any listed platform? Open a PR updating `data/platforms.json` with the new primary vendor pricing URL and `checkedDate`, re-run `npm test`, and update `BENCHMARKS.md`.

## License

MIT © 2026 Chargezen
