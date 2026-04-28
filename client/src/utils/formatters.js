export const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

export const getLowestPrice = (product) => {
  const inStock = product?.priceComparison?.filter((entry) => entry.stock) || [];
  return inStock.sort((a, b) => a.price - b.price)[0];
};

export const titleMap = {
  mobiles: "Mobile Phones",
  laptops: "Laptops",
  earbuds: "Earbuds",
  headphones: "Headphones",
  watches: "Smart Watches",
  "pc-components": "PC Components",
};
