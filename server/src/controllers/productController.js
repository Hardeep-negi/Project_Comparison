import Product from "../models/Product.js";
import { buildProductQuery } from "../utils/filterBuilder.js";
import { normalizeProduct, normalizeProducts } from "../utils/productNormalizer.js";

const filterByPrice = (products, query) =>
  normalizeProducts(products).filter((product) => {
    const prices = (product.priceComparison || []).filter((item) => item.stock).map((item) => item.price);
    if (!prices.length) return true;
    const lowest = Math.min(...prices);
    if (query.priceMin && lowest < Number(query.priceMin)) return false;
    if (query.priceMax && lowest > Number(query.priceMax)) return false;
    return true;
  });

const buildSort = (sortBy) => {
  switch (sortBy) {
    case "price-low-high":
      return { "priceComparison.0.price": 1 };
    case "price-high-low":
      return { "priceComparison.0.price": -1 };
    case "rating":
      return { "ratings.average": -1 };
    case "newest":
      return { createdAt: -1 };
    default:
      return { trending: -1, createdAt: -1 };
  }
};

export const getProducts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const filters = buildProductQuery(req.query);

  const matches = await Product.find(filters).sort(buildSort(req.query.sort));
  const filtered = filterByPrice(matches, req.query);
  const products = filtered.slice((page - 1) * limit, page * limit);
  const total = filtered.length;

  return res.json({
    products,
    page,
    total,
    pages: Math.ceil(total / limit),
  });
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const similarProducts = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
  })
    .limit(8)
    .sort({ "ratings.average": -1 });

  return res.json({ product: normalizeProduct(product), similarProducts: normalizeProducts(similarProducts) });
};

export const getProductsByCategory = async (req, res) => {
  const category = req.params.category;
  const filters = buildProductQuery({ ...req.query, category });
  const products = filterByPrice(await Product.find(filters).sort(buildSort(req.query.sort)), req.query);
  return res.json({ products });
};

export const searchProducts = async (req, res) => {
  const term = req.query.q?.trim();

  if (!term) {
    return res.json({ suggestions: [], results: [] });
  }

  const results = await Product.find({
    $or: [
      { name: { $regex: term, $options: "i" } },
      { brand: { $regex: term, $options: "i" } },
      { category: { $regex: term, $options: "i" } },
      { "specifications.processor": { $regex: term, $options: "i" } },
    ],
  }).limit(20);

  return res.json({
    suggestions: normalizeProducts(results).slice(0, 6).map((item) => ({
      id: item._id,
      name: item.name,
      brand: item.brand,
      category: item.category,
      image: item.image,
    })),
    results: normalizeProducts(results),
  });
};

export const compareProducts = async (req, res) => {
  const ids = (req.query.ids || "").split(",").filter(Boolean);

  if (ids.length < 2) {
    return res.status(400).json({ message: "At least two product ids are required" });
  }

  const products = await Product.find({ _id: { $in: ids } });
  return res.json({ products: normalizeProducts(products) });
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  return res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json({ message: "Product deleted" });
};
