// Evergreen SEO/AEO/GEO copy for the store hub pages (/stores/[slug]).
// This is the content vehicle that replaces per-store blog posts: a keyword-tuned
// intro at the top and store-specific "people also ask" FAQs at the bottom, tuned
// to the head terms DataForSEO confirmed (flipkart offers today 40.5k, amazon
// coupons today 12.1k). Keyed by the real DB store slugs. Facts are evergreen and
// honest — no fabricated prices. Prices are checked when a deal is listed, NOT
// continuously, so never write "live price", "refreshed daily" or "ranked by discount"
// (default order is newest first).

import { SITE_NAME } from "@/lib/site";

export type StoreSeo = {
  domain: string; // for the favicon mark
  seoTitle: string; // <= 60 chars
  seoDesc: string; // 150-160 chars
  intro: string[]; // GEO answer-first paragraphs, rendered above the deal grid
  faqs: { q: string; a: string }[]; // store-specific searched questions (AEO)
};

export const STORE_SEO: Record<string, StoreSeo> = {
  amazon: {
    domain: "amazon.in",
    seoTitle: "Amazon Offers & Coupons Today — Deals Live Now",
    seoDesc:
      "Amazon offers and coupons today, newest first, with the price checked when each deal is listed. See Amazon India discounts, clip coupons and bank offer tips.",
    intro: [
      "Amazon India offers today are gathered here in one place: each deal links to one Amazon product and shows the price we saw on the product page when we listed it. New deals are added through the day and appear first. Set Sort by to Biggest Discount to see the highest percentages off MRP.",
      "The fastest way to save more on Amazon is to stack: apply any on-page coupon, then pay with a card running a bank offer or use Amazon Pay for cashback. Prices and stock change quickly, so confirm the amount on Amazon before you pay.",
    ],
    faqs: [
      { q: "What are the best Amazon offers today?", a: "The best Amazon offers today are the ones with a real discount off the genuine market price, not an inflated MRP. This page lists Amazon India deals newest first; set Sort by to Biggest Discount to see the highest percentages off MRP." },
      { q: "How do I get Amazon coupons today?", a: "Many Amazon products show a clip-on coupon on the product page that applies at checkout. On top of that, look for card and bank offers and Amazon Pay cashback. The deals here show the price we saw when we listed them, and any additional coupon is shown on the Amazon product page." },
      { q: "Does Amazon have a deal of the day?", a: "Yes. Amazon runs Deal of the Day and time-limited Lightning Deals daily. Those short-window discounts are exactly the kind of live deal we track here, so you can catch them before they sell out." },
      { q: "How can I save more on Amazon India?", a: "Stack a product coupon with a bank or card offer, and pay via a rewarding method like Amazon Pay. Buying during a sale event (Great Indian Festival, Prime Day) adds another layer of discount on top of everyday deals." },
      { q: "Are the Amazon prices on this page live?", a: "Not always. We check the price on Amazon when we list a deal and correct it when we find a change, but older deals can drift. Confirm the price on the product page before you buy." },
    ],
  },
  flipkart: {
    domain: "flipkart.com",
    seoTitle: "Flipkart Offers Today: Is 99% Off Real? Live Deals",
    seoDesc:
      "Flipkart offers today, with the price checked when each deal is posted. See what discounts are really live, why 99% off is rare, and how to stack bank offers.",
    intro: [
      "Flipkart offers today are collected on this page, newest first. Each deal links to one Flipkart product, with the price we saw when we posted it. Looking for 99% off? When we counted on 27 December 2026, none of our 775 live Flipkart deals was 95% off or more. The highest was 94% off the listed MRP, and most were at least 50% off.",
      "To pay less on a Flipkart deal, check for a bank or card offer at checkout and use SuperCoins where they apply. Prices and stock change quickly, so confirm the amount on Flipkart before you pay.",
    ],
    faqs: [
      { q: "Is there a Flipkart offer today with 99% off?", a: "We have not found one among our live deals. On 27 December 2026 we had 775 live Flipkart deals and the highest discount was 94% off the listed MRP. Treat a 99% off claim with care: check that the link opens flipkart.com, and compare the final price with other stores, because a high MRP can make any discount look bigger." },
      { q: "Which Flipkart deals cost ₹99 or less?", a: "A few do, mostly small items such as stationery, soap and gas lighters. Set Sort by to Price: Low to High on this page to see the cheapest Flipkart deals first. Delivery charges can apply on low-value orders, so check the total at checkout." },
      { q: "What are the best Flipkart offers today?", a: "Set Sort by to Biggest Discount on this page to see the highest percentages first. The percentage is measured against the listed MRP, so compare the selling price with other stores before you decide." },
      { q: "How do I get a Flipkart discount coupon?", a: "Flipkart discounts usually come as on-page offers, bank and card offers at checkout, and SuperCoin redemptions rather than typed codes. Any extra offer appears on the Flipkart product page." },
      { q: "Are these Flipkart prices updated today?", a: "Not always. We check the price when we post a deal and correct it when we find a change, but older deals can drift. Confirm the final price on Flipkart before you pay." },
    ],
  },
  myntra: {
    domain: "myntra.com",
    seoTitle: "Myntra Offers & Coupons Today — Fashion Deals",
    seoDesc:
      "Myntra offers and coupons today on fashion, footwear and beauty. Prices checked when each deal is listed, plus how to combine brand discounts with bank offers.",
    intro: [
      "Myntra offers today cover fashion, footwear, beauty and accessories, all on one page. Each deal shows the price we saw on Myntra when we listed it, and the newest deals come first.",
      "The best Myntra savings usually come from stacking a brand or coupon discount with a bank or card offer at checkout, and shopping during events like the End of Reason Sale. Sizes on the best-priced styles run out fast, so grab the deal while your size is in stock.",
    ],
    faqs: [
      { q: "What are the best Myntra offers today?", a: "The best Myntra offers today are the styles with the deepest genuine discount off MRP. This page lists Myntra deals newest first; set Sort by to Biggest Discount to see the highest percentages first." },
      { q: "How do I use a Myntra coupon code?", a: "Myntra discounts mostly apply automatically as brand offers and bank offers at checkout rather than typed codes. The deals here show the discounted price we saw when we listed them; any extra offer shows on the Myntra product or checkout page." },
      { q: "When does Myntra have its biggest sale?", a: "Myntra's largest event is the End of Reason Sale, with the steepest discounts of the year. Between events, the everyday live deals tracked here still offer strong fashion and beauty savings." },
      { q: "How can I save more on Myntra?", a: "Combine the deal price with a bank or card offer, apply eligible brand coupons, and shop during a sale event. Checking daily catches new markdowns before popular sizes sell out." },
    ],
  },
  jiomart: {
    domain: "jiomart.com",
    seoTitle: "JioMart Offers Today — Deals & Coupons Live Now",
    seoDesc:
      "JioMart offers today across groceries, electronics and home. Prices checked when each deal is listed, plus how to combine coupons with bank offers.",
    intro: [
      "JioMart offers today span groceries, home, electronics and daily essentials, gathered on one page. Each deal shows the price we saw on JioMart when we listed it, and the newest deals come first.",
      "To save the most on JioMart, apply any on-page coupon and pay with a card carrying a running bank offer. Prices and stock change quickly on everyday essentials, so confirm the amount on JioMart before you pay.",
    ],
    faqs: [
      { q: "What are the best JioMart offers today?", a: "The best JioMart offers today are the products with a real discount off the usual selling price. This page lists JioMart deals newest first; set Sort by to Biggest Discount to see the highest percentages first." },
      { q: "How do I get a JioMart coupon?", a: "JioMart discounts appear as on-page offers and bank or card offers at checkout. The deals here show the discounted price we saw when we listed them, and any additional coupon is applied on the JioMart product or cart page." },
      { q: "Does JioMart have daily deals?", a: "Yes. JioMart runs regular deals on groceries, electronics and home essentials, plus larger sale events. We add the ones we find to this page." },
      { q: "How can I save more on JioMart?", a: "Stack an on-page coupon with a bank or card offer at checkout, and buy during a sale event for deeper discounts. Checking daily catches fresh markdowns on fast-moving essentials." },
    ],
  },
  shopsy: {
    domain: "shopsy.in",
    seoTitle: "Shopsy Offers Today — Budget Deals & Coupons",
    seoDesc:
      "Shopsy offers today: budget-friendly deals on fashion, home and accessories from Flipkart's Shopsy. Prices checked when listed, plus tips to save even more.",
    intro: [
      "Shopsy offers today bring together the budget-friendly deals from Flipkart's Shopsy on fashion, home, accessories and daily-use products, all on one page. Each deal shows the price we saw on Shopsy when we listed it. Set Sort by to Price: Low to High to see the cheapest first.",
      "Shopsy is already priced low, but you can still stack a bank or card offer at checkout to save more, and the deepest deals land during sale events. Popular low-price items sell out quickly, so confirm price and stock on Shopsy before you pay.",
    ],
    faqs: [
      { q: "What are the best Shopsy offers today?", a: "The best Shopsy offers today are the lowest genuine prices on everyday fashion and home products. This page lists Shopsy deals newest first; set Sort by to Price: Low to High or Biggest Discount to find the top budget picks." },
      { q: "Is Shopsy cheaper than Flipkart?", a: "Shopsy is Flipkart's value platform and often lists everyday and unbranded products at lower prices. For the same branded item, compare both — the deals here show the Shopsy price we saw when we listed them." },
      { q: "How do I save more on Shopsy?", a: "Even on already-low Shopsy prices you can add a bank or card offer at checkout, and the biggest drops come during sale events. Checking daily catches new budget deals before they sell out." },
      { q: "Are Shopsy prices on this page live?", a: "Not always. We check the price when we list a deal, but older deals can drift. Confirm the final price at checkout, as budget deals can change or sell out quickly." },
    ],
  },
};

// Generic evergreen SEO/AEO/GEO copy for any store not in the hand-tuned map
// above. Store-name-templated, honest and fabrication-free (no prices/claims) so
// even a hub with zero live deals is a real, citable page instead of thin content.
const genericStoreSeo = (slug: string, name: string): StoreSeo => ({
  domain: `${slug}.com`,
  seoTitle: `${name} Offers & Coupons Today — Deals Live`.slice(0, 60),
  seoDesc:
    `${name} offers and coupons today on ${SITE_NAME}. See ${name} deals, newest first, with the price checked when each one is listed, plus tips to save more.`.slice(
      0,
      160,
    ),
  intro: [
    `${name} offers today are gathered on this page so you can find the discounts in one place. Each deal links to one ${name} product and shows the price we saw when we listed it. The newest deals come first.`,
    `To save the most on a ${name} deal, apply any on-page coupon and pay with a card carrying a running bank offer or a rewarding wallet. Prices and stock change quickly, so confirm the amount on ${name} before you pay.`,
  ],
  faqs: [
    {
      q: `What are the best ${name} offers today?`,
      a: `The best ${name} offers today are the ones with a real discount off the genuine selling price, not an inflated MRP. This page lists ${name} deals newest first; set Sort by to Biggest Discount to see the highest percentages first.`,
    },
    {
      q: `How do I get a ${name} coupon or discount?`,
      a: `${name} discounts usually apply as on-page offers and bank or card offers at checkout rather than typed codes. The deals here show the price we saw when we listed them, and any extra coupon appears on the ${name} product or checkout page.`,
    },
    {
      q: `How often are new ${name} deals added?`,
      a: `We add ${name} deals when we find one worth listing, so there is no fixed schedule. The newest deal is always at the top of this page.`,
    },
    {
      q: `How can I save more on ${name}?`,
      a: `Stack the deal price with a bank or card offer at checkout, apply any eligible coupon, and buy during a sale event when discounts are deepest. Checking daily catches fresh ${name} markdowns before they sell out.`,
    },
  ],
});

// name is used only to build the generic fallback for stores outside the
// hand-tuned map; the map entries win when present.
export const storeSeo = (slug: string, name?: string): StoreSeo | undefined =>
  STORE_SEO[slug] ?? (name ? genericStoreSeo(slug, name) : undefined);

// storeSeo() never returns undefined for a named store — every hub gets the
// generic fallback copy. Index/sitemap decisions need the *hand-written* set,
// so ask for that explicitly instead of truth-testing storeSeo().
export const hasStoreSeo = (slug: string) => slug in STORE_SEO;
