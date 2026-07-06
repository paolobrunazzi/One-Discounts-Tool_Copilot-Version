import { load } from "cheerio";
import { fetch } from "undici";

const UA = "Mozilla/5.0 (compatible; ODT-Scraper/1.0)";
const timeoutFetch = (u, opts = {}, ms = 15000) => {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(u, {
    ...opts,
    signal: ctrl.signal,
    headers: {
      ...(opts.headers || {}),
      "user-agent": UA,
      "accept-language": "it-IT,it;q=0.9,en;q=0.8",
      "accept": "text/html,application/xhtml+xml"
    }
  }).finally(() => clearTimeout(t));
};

function toNum(s) {
  if (!s) return null;
  const cleaned = String(s).replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = parseFloat(cleaned);
  return isNaN(n) ? null : n;
}
function domain(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } }
function absUrl(base, href) { try { return new URL(href, base).href; } catch { return href; } }

/* ---------- Site parsers ---------- */
const parsers = {
  "amevista.com": {
    kind: "listing",
    listItems: ($) => $(".product-item, .products .product, li.item.product").toArray(),
    parseItem: ($, el, baseUrl) => {
      const $el = $(el);
      const url = absUrl(baseUrl, $el.find("a").first().attr("href") || "");
      const name = ($el.find(".product-item-name, .product-name, .product-item-link").first().text() || "").trim();
      const price = toNum($el.find(".price-final_price .price, [data-price-type='finalPrice'] .price, .price").first().text());
      const startPrice = toNum($el.find(".old-price .price, .price-wrapper.old-price .price").first().text());
      const image = $el.find("img").first().attr("src") || $el.find("img").first().attr("data-src");
      const brand = (name.split(" ")[0] || "").trim();
      const familyKey = name.replace(/\s+\S+$/, "").toLowerCase().trim();
      return {
        site: "amevista.com", brand, model: name, sku: null, url,
        price, startPrice,
        discount: price && startPrice ? +((1 - price / startPrice) * 100).toFixed(1) : null,
        image, familyKey
      };
    },
    nextPage: (cur, page) => {
      const url = new URL(cur);
      url.searchParams.set("p", String(page + 1));
      return url.href;
    },
    dedup: true
  },
  "otticasm.com": {
    kind: "listing",
    listItems: ($) => $(".product-item, li.product, .item.product").toArray(),
    parseItem: ($, el, baseUrl) => {
      const $el = $(el);
      const url = absUrl(baseUrl, $el.find("a").first().attr("href") || "");
      const name = ($el.find(".product-item-name, .woocommerce-loop-product__title").first().text() || "").trim();
      const price = toNum($el.find(".price ins .amount, .price .amount, .price").last().text());
      const startPrice = toNum($el.find(".price del .amount, .old-price .price").first().text());
      const image = $el.find("img").first().attr("src");
      const brand = (name.split(" ")[0] || "").trim();
      return {
        site: "otticasm.com", brand, model: name, sku: null, url,
        price, startPrice,
        discount: price && startPrice ? +((1 - price / startPrice) * 100).toFixed(1) : null,
        image
      };
    },
    nextPage: (cur, page) => {
      const url = new URL(cur);
      url.searchParams.set("p", String(page + 1));
      return url.href;
    }
  },
  "blickers.com": {
    kind: "listing",
    listItems: ($) => $("[data-product-id], .product-card, .product-tile").toArray(),
    parseItem: ($, el, baseUrl) => {
      const $el = $(el);
      const url = absUrl(baseUrl, $el.find("a").first().attr("href") || "");
      const brand = ($el.find(".brand,[data-brand]").first().text() || "").trim() || "Persol";
      const name = ($el.find(".name,.product-name,[data-name]").first().text() || "").trim();
      const price = toNum($el.find(".price-now,.price,.current-price").first().text());
      const startPrice = toNum($el.find(".price-was,.old-price,.original-price").first().text());
      return {
        site: "blickers.com", brand, model: name, sku: null, url,
        price, startPrice,
        discount: price && startPrice ? +((1 - price / startPrice) * 100).toFixed(1) : null,
        image: $el.find("img").first().attr("src")
      };
    },
    nextPage: (cur, page) => {
      const url = new URL(cur);
      url.searchParams.set("page", String(page + 1));
      return url.href;
    },
    warnInfinite: true
  },
  "edel-optics.it": {
    kind: "listing",
    listItems: ($) => $(".product-item, .item.product, .product-tile").toArray(),
    parseItem: ($, el, baseUrl) => {
      const $el = $(el);
      const url = absUrl(baseUrl, $el.find("a").first().attr("href") || "");
      const name = ($el.find(".product-item-name, .product-name").first().text() || "").trim();
      const price = toNum($el.find(".price-final_price .price, .price").first().text());
      const startPrice = toNum($el.find(".old-price .price").first().text());
      const brand = (name.split(" ")[0] || "").trim();
      return {
        site: "edel-optics.it", brand, model: name, sku: null, url,
        price, startPrice,
        discount: price && startPrice ? +((1 - price / startPrice) * 100).toFixed(1) : null,
        image: $el.find("img").first().attr("src")
      };
    },
    nextPage: (cur, page) => {
      const url = new URL(cur);
      url.searchParams.set("p", String(page + 1));
      return url.href;
    }
  },
  "miaburton.com": {
    kind: "listing",
    listItems: ($) => $(".product-card, .grid-product__content, [data-product-handle], .product-item").toArray(),
    parseItem: ($, el, baseUrl) => {
      const $el = $(el);
      const url = absUrl(baseUrl, $el.find("a").first().attr("href") || "");
      const name = ($el.find(".product-card__title, .grid-product__title, .product-title").first().text() || "").trim();
      const brand = ($el.find(".product-card__vendor,.grid-product__vendor,.vendor").first().text() || "").trim();
      const price = toNum($el.find(".product-card__price--sale, .grid-product__price, .price").first().text());
      const startPrice = toNum($el.find(".product-card__price--original, .grid-product__price--original, .compare-at-price").first().text());
      return {
        site: "miaburton.com", brand, model: name, sku: null, url,
        price, startPrice,
        discount: price && startPrice ? +((1 - price / startPrice) * 100).toFixed(1) : null,
        image: $el.find("img").first().attr("src")
      };
    },
    warnInfinite: true
  }
};

/* Generic JSON-LD product extractor */
function genericProduct(url, html) {
  const $ = load(html);
  const site = domain(url);
  const scripts = $("script[type='application/ld+json']").toArray();
  let product = null;
  for (const s of scripts) {
    try {
      const raw = $(s).contents().text();
      const parsed = JSON.parse(raw);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      for (const obj of arr) {
        const nodes = obj["@graph"] ? obj["@graph"] : [obj];
        for (const n of nodes) {
          const type = Array.isArray(n["@type"]) ? n["@type"][0] : n["@type"];
          if (type === "Product") { product = n; break; }
        }
        if (product) break;
      }
    } catch {}
    if (product) break;
  }
  if (product) {
    const offer = Array.isArray(product.offers) ? product.offers[0] : product.offers || {};
    const price = toNum(offer.price ?? offer.lowPrice);
    return {
      site,
      brand: (product.brand && (product.brand.name || product.brand)) || null,
      model: product.name || null,
      sku: product.sku || product.mpn || null,
      url,
      price,
      startPrice: null,
      discount: null,
      image: Array.isArray(product.image) ? product.image[0] : product.image,
      description: product.description || null
    };
  }
  // Fallback: OpenGraph
  const og = (n) => $(`meta[property='og:${n}']`).attr("content");
  const price = toNum(og("price:amount") || $("[itemprop='price']").attr("content"));
  return {
    site,
    brand: null,
    model: og("title") || $("title").text().trim(),
    sku: null,
    url,
    price,
    startPrice: null,
    discount: null,
    image: og("image"),
    description: og("description")
  };
}

async function scrapeListing(url, parser, maxPages) {
  const items = [];
  const warnings = [];
  let cur = url;
  for (let p = 0; p < maxPages; p++) {
    let html;
    try {
      const r = await timeoutFetch(cur);
      if (!r.ok) { warnings.push(`HTTP ${r.status} on ${cur}`); break; }
      html = await r.text();
    } catch (e) {
      warnings.push(`Fetch error on ${cur}: ${e.message}`);
      break;
    }
    const $ = load(html);
    const nodes = parser.listItems($);
    if (!nodes.length) {
      if (p === 0 && parser.warnInfinite) {
        warnings.push(`No items found via static HTML on ${cur}. Site likely uses infinite scroll / JS rendering.`);
      }
      break;
    }
    for (const el of nodes) {
      try { items.push(parser.parseItem($, el, cur)); } catch {}
    }
    if (!parser.nextPage) break;
    cur = parser.nextPage(cur, p);
  }
  return { items, warnings };
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { urls = [], mode = "auto", maxOutput = 50, maxPages = 3 } = req.body || {};
  const allRows = [];
  const warnings = [];

  for (const url of urls) {
    const host = domain(url);
    const parser = parsers[host];
    try {
      if (parser && (mode === "auto" || mode === "listing")) {
        const { items, warnings: w } = await scrapeListing(url, parser, maxPages);
        warnings.push(...w);
        let output = items;
        if (parser.dedup) {
          const seen = new Set();
          output = items.filter(x => {
            const k = x.familyKey || x.model;
            if (!k || seen.has(k)) return false;
            seen.add(k); return true;
          });
        }
        allRows.push(...output);
      } else {
        const r = await timeoutFetch(url);
        const html = await r.text();
        allRows.push(genericProduct(url, html));
      }
    } catch (e) {
      warnings.push(`Error on ${url}: ${e.message}`);
    }
    if (allRows.length >= maxOutput) break;
  }

  res.json({ rows: allRows.slice(0, maxOutput), warnings });
}
