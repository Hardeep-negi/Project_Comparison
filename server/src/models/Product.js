import mongoose from "mongoose";

const priceComparisonSchema = new mongoose.Schema(
  {
    store: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    discount: { type: String, required: true },
    delivery: { type: String, required: true },
    rating: { type: Number, required: true },
    stock: { type: Boolean, default: true },
    link: { type: String, required: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    brand: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    subcategory: String,
    image: { type: String, required: true },
    gallery: [{ type: String }],
    shortDescription: String,
    highlights: [{ type: String }],
    tags: [{ type: String }],
    ratings: {
      average: { type: Number, default: 4.2 },
      count: { type: Number, default: 120 },
    },
    priceComparison: [priceComparisonSchema],
    specifications: { type: mongoose.Schema.Types.Mixed, default: {} },
    features: { type: mongoose.Schema.Types.Mixed, default: {} },
    badges: [{ type: String }],
    score: { type: Number, default: 78 },
    trending: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    aiRecommended: { type: Boolean, default: false },
    stockStatus: { type: String, default: "In Stock" },
    source: { type: String, default: "database" },
  },
  { timestamps: true, strict: false }
);

export default mongoose.model("Product", productSchema, "Products");
