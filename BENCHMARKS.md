# 2026 Shopify Subscription App Fee Benchmarks (Verified December 3, 2026)

Every figure below is computed directly from [`data/platforms.json`](data/platforms.json) using [`scripts/calculate-tco.js`](scripts/calculate-tco.js) and synced with [`Reactwebsite/src/data/subscriptionAppRates.js`](https://chargezen.com/tools/recharge-cost-calculator). Software fees only — Shopify Payments / payment processor fees and taxes are excluded.

---

## Published Fee Formulas (10 Platforms)

| Platform | Monthly Base | % GMV Fee | Per-Order Fee | Extra / Tier Notes | Primary Source |
|---|---:|---:|---:|---|---|
| **Recharge Starter** | $149 | 1.50% | $0.20 | Basic feature set | [getrecharge.com/pricing](https://getrecharge.com/pricing/) |
| **Recharge Scale** | $499 | 1.25% | $0.20 | 12-month terms; acquired Skio ($105M) Apr 30, 2026 | [getrecharge.com/pricing](https://getrecharge.com/pricing/) |
| **Skio Scale** | $499 annual / $599 monthly | 1.25% | $0.20 | Applied to full order total incl. one-time items, shipping & tax | [skio.com/pricing](https://skio.com/pricing) |
| **Loop Starter** | $99 | 1.00% | $0.00 | +$0.15/order if Loop Loyalty is active | [loopwork.co/pricing](https://www.loopwork.co/pricing) |
| **Loop Pro** | $399 | 0.75% | $0.00 | +$0.10/order if Loop Loyalty is active | [loopwork.co/pricing](https://www.loopwork.co/pricing) |
| **Stay AI Standard** | $499 | 1.00% | $0.19 | High Growth tier is custom quote | [stay.ai/pricing](https://stay.ai/pricing) |
| **Smartrr Launch / Grow / Excel** | $99 / $299 / $499+ | 1.00% | $0.00 | 1% subscriber GMV on every plan | [smartrr.com/pricing](https://smartrr.com/pricing) |
| **Appstle Subscriptions** | $0–$100 (up to $100K/mo GMV) | 0.00% | $0.00 | Custom Enterprise quote above $100K/mo sub GMV; sibling apps billed separately | [apps.shopify.com/subscriptions-by-appstle](https://apps.shopify.com/subscriptions-by-appstle) |
| **Seal Subscriptions** | $0–$399 (20% off annual) | 0.00% | $0.00 | Tiered by total subscription count (50 / 100 / 250 / 500 / 2K / 50K / 150K) | [sealsubscriptions.com/pricing](https://www.sealsubscriptions.com/pricing) |
| **Recurly Commerce** | $0 | 0.65% | $0.19 | Formerly Prive; native Shopify Checkout | [apps.shopify.com/recurly-commerce](https://apps.shopify.com/recurly-commerce) |
| **Recurly Core Starter** | $249 | 0.90% | $0.00 | 0.9% applies to monthly revenue above $40,000 | [recurly.com/pricing](https://recurly.com/pricing/) |
| **Ordergroove (min)** | $2,917+ | Custom | $0.00 | $35,004/yr published minimum; negotiated GMV % & onboarding extra | [apps.shopify.com/ordergroove](https://apps.shopify.com/ordergroove) |
| **Chargezen Subscriptions** | $99 Advanced / $199 Plus ($990 / $1,990 annual) | **0.00%** | **$0.00** | Native Shopify Checkout, passwordless portal, cancel flows, daily risk score | [chargezen.com/pricing](https://chargezen.com/pricing) |

---

## Annual Software Cost Across Order Volumes ($50 AOV, Annual Billing)

| Platform | 500 Orders/Mo ($25K GMV) | 2,000 Orders/Mo ($100K GMV) | 5,000 Orders/Mo ($250K GMV) | 15,000 Orders/Mo ($750K GMV) |
|---|---:|---:|---:|---:|
| **Recharge Starter** | $7,488 | $24,588 | $58,788 | $172,788 |
| **Recharge Scale** | $10,938 | $25,788 | **$55,488** | $154,488 |
| **Skio Scale (Annual)** | $10,938 | $25,788 | **$55,488** | $154,488 |
| **Stay AI Standard** | $10,128 | $22,548 | **$47,388** | $130,188 |
| **Smartrr Excel (min)** | $8,988 | $17,988 | **$35,988** | $95,988 |
| **Ordergroove (min floor)** | $35,004 | $35,004 | **$35,004** | $35,004+ |
| **Loop Pro (with Loyalty +$0.10/order)** | $7,638 | $16,188 | **$33,288** | $90,288 |
| **Recurly Commerce** | $3,090 | $12,360 | **$30,900** | $92,700 |
| **Loop Pro (base only)** | $7,038 | $13,788 | **$27,288** | $72,288 |
| **Recurly Core Starter** | $2,988 | $9,468 | **$25,668** | $79,668 |
| **Chargezen Plus (Annual)** | $1,990 | $1,990 | **$1,990** | $1,990 |
| **Seal Subscriptions (Annual)** | $240 | $864 | $1,910 | $1,910 |
| **Appstle Subscriptions** | $1,200 | $1,200 | Custom (> $100K GMV)* | Custom (> $100K GMV)* |
| **Chargezen Advanced (Annual)** | $990 | $990 | $990 | $990 |

\* Appstle's published $100/mo Business Premium tier caps at $100,000/mo in subscription GMV; stores above $100K/mo move to custom Enterprise pricing, and sibling apps (Loyalty, Memberships, Bundles) bill separately.

---

## Key 2026 Fee Findings

1. **The $53,498 Annual Gap at 5,000 Orders/Mo:** At 5,000 monthly orders and a $50 average order ($250K/mo subscription GMV), Recharge Scale and Skio Scale each bill **$55,488/year** in subscription software fees, compared with **$1,990/year** on Chargezen Subscriptions (Shopify Plus annual) — a **$53,498/year** spread.
2. **Loop Pro Loyalty-Order Surcharge:** Loop Pro's headline rate is `$399/mo + 0.75%` (`$27,288/year` at 5,000 orders/mo), but enabling Loop Loyalty adds `$0.10/order` (`+$6,000/year`, bringing the total to `$33,288/year`).
3. **April 30, 2026 Consolidation:** Recharge acquired Skio for $105M on April 30, 2026, consolidating the two largest `1.25% + $0.20` transaction-fee Shopify subscription platforms under one roof.

## Interactive Web Calculator

Model custom order volumes, average order values, and billing terms with zero signup at **[chargezen.com/tools/recharge-cost-calculator](https://chargezen.com/tools/recharge-cost-calculator)**.
