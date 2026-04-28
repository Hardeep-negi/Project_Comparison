export const buildProductQuery = (query) => {
  const filters = {};
  const categoryAliases = {
    mobiles: ["mobiles", "mobile", "mobile phones", "smartphones"],
    laptops: ["laptops", "laptop", "macbooks", "macbook"],
    earbuds: ["earbuds", "earbud", "tws"],
    headphones: ["headphones", "headphone"],
    watches: ["watches", "watch", "smart watches", "smartwatch", "smart watch"],
    "pc-components": ["pc-components", "pc components", "components", "computer components"],
  };

  if (query.category) {
    const aliases = categoryAliases[query.category] || [query.category];
    filters.category = { $in: aliases.map((item) => new RegExp(`^${item}$`, "i")) };
  }
  if (query.brand) filters.brand = { $in: query.brand.split(",") };
  if (query.search) {
    filters.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { brand: { $regex: query.search, $options: "i" } },
      { category: { $regex: query.search, $options: "i" } },
      { "specifications.processor": { $regex: query.search, $options: "i" } },
      { "performance.processor": { $regex: query.search, $options: "i" } },
    ];
  }

  const numericKeys = ["ram", "storage", "priceMin", "priceMax"];
  numericKeys.forEach((key) => {
    if (query[key]) query[key] = Number(query[key]);
  });

  if (query.ram) {
    filters.$and = [
      ...(filters.$and || []),
      {
        $or: [
          { "specifications.ram": { $regex: `${query.ram}`, $options: "i" } },
          { "performance.ram": { $regex: `${query.ram}`, $options: "i" } },
        ],
      },
    ];
  }

  if (query.storage) {
    filters.$and = [
      ...(filters.$and || []),
      {
        $or: [
          { "specifications.storage": { $regex: `${query.storage}`, $options: "i" } },
          { "general.storageOptions": { $regex: `${query.storage}`, $options: "i" } },
        ],
      },
    ];
  }

  if (query.processor) {
    filters.$and = [
      ...(filters.$and || []),
      {
        $or: [
          { "specifications.processor": { $regex: query.processor, $options: "i" } },
          { "performance.processor": { $regex: query.processor, $options: "i" } },
        ],
      },
    ];
  }

  return filters;
};
