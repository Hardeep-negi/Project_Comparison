import { createPriceComparison } from "./mockPriceEngine.js";

const pickFirst = (...values) => values.find((value) => value && `${value}`.trim());

const ensureArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (!value) return [];
  return [value];
};

const deriveSpecifications = (product) => {
  if (product.specifications && Object.keys(product.specifications).length) {
    return product.specifications;
  }

  const processor = pickFirst(product.performance?.processor, product.performance?.chipset);
  const ram = Array.isArray(product.performance?.ram)
    ? product.performance.ram.join(" / ")
    : product.performance?.ram;
  const storage = Array.isArray(product.general?.storageOptions)
    ? product.general.storageOptions.join(" / ")
    : product.general?.storageOptions || product.storage;
  const display = pickFirst(product.display?.size, product.display?.type, product.screen);
  const battery = pickFirst(product.battery?.capacity, product.batteryLife);

  return Object.fromEntries(
    Object.entries({
      processor,
      ram,
      storage,
      display,
      battery,
      os: product.os,
      rearCamera: pickFirst(product.rearCamera?.primary, product.rearCamera?.primaryCamera),
      frontCamera: product.frontCamera?.camera,
    }).filter(([, value]) => value)
  );
};

const deriveHighlights = (product, specifications) => {
  if (product.highlights?.length) {
    return product.highlights;
  }

  return [
    specifications.processor,
    specifications.ram,
    specifications.storage,
    specifications.display,
    specifications.battery,
  ].filter(Boolean).slice(0, 5);
};

const deriveGallery = (product) => {
  if (Array.isArray(product.gallery) && product.gallery.length) return product.gallery;
  return product.image ? [product.image] : [];
};

const deriveAnchorPrice = (product, priceComparison) => {
  if (priceComparison?.length) {
    return Math.min(...priceComparison.filter((item) => item.stock).map((item) => item.price || Infinity));
  }

  const category = `${product.category || ""}`.toLowerCase();
  if (category.includes("mobile")) return 69999;
  if (category.includes("ear")) return 5999;
  if (category.includes("mac")) return 129999;
  if (category.includes("laptop")) return 94999;
  return 24999;
};

export const normalizeProduct = (doc) => {
  const product = doc.toObject ? doc.toObject() : { ...doc };
  const specifications = deriveSpecifications(product);
  const existingPriceComparison = Array.isArray(product.priceComparison) ? product.priceComparison : [];
  const usablePriceComparison = existingPriceComparison.length
    ? existingPriceComparison
    : createPriceComparison(product.name, deriveAnchorPrice(product, existingPriceComparison));

  return {
    ...product,
    ratings: product.ratings?.average ? product.ratings : { average: 4.2, count: 120 },
    image: product.image || product.gallery?.[0] || "",
    gallery: deriveGallery(product),
    specifications,
    highlights: deriveHighlights(product, specifications),
    shortDescription:
      product.shortDescription ||
      `${product.brand} ${product.name} with detailed specs, generated price comparison, and store-level buying options.`,
    badges: product.badges?.length ? product.badges : product.trending ? ["Trending"] : [],
    score: product.score || 78,
    priceComparison: usablePriceComparison,
  };
};

export const normalizeProducts = (products) => products.map(normalizeProduct);
