const STORES = [
  { name: "Amazon", base: "https://www.amazon.in/s?k=" },
  { name: "Flipkart", base: "https://www.flipkart.com/search?q=" },
  { name: "Official Website", base: "https://www.google.com/search?q=" },
  { name: "Croma", base: "https://www.croma.com/search/?text=" },
];

const deliveryWindows = ["1-2 days", "2-4 days", "3-5 days", "Tomorrow"];

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const createPriceComparison = (productName, anchorPrice) =>
  STORES.map((store, index) => {
    const outOfStock = Math.random() < 0.14 && index !== 2;
    const variance = randomInt(-4500, 3500);
    const price = Math.max(999, anchorPrice + variance);
    const originalPrice = Math.round(price * (1 + randomInt(4, 16) / 100));
    const discount = `${Math.round(((originalPrice - price) / originalPrice) * 100)}%`;

    return {
      store: store.name,
      price,
      originalPrice,
      discount,
      delivery: outOfStock ? "Out of Stock" : deliveryWindows[randomInt(0, deliveryWindows.length - 1)],
      rating: Number((4 + Math.random() * 0.9).toFixed(1)),
      stock: !outOfStock,
      link: `${store.base}${encodeURIComponent(productName)}`,
    };
  });

export const lowestPrice = (priceComparison = []) =>
  priceComparison.filter((entry) => entry.stock).sort((a, b) => a.price - b.price)[0]?.price ?? null;
