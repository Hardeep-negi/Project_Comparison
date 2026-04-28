import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import { mockCatalog, getMockImage } from "../data/mockCatalog.js";
import { createPriceComparison } from "../utils/mockPriceEngine.js";
import { slugify } from "../utils/slugify.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const buildSpecs = (category, template, imageIndex) => {
  if (category === "laptops") {
    const [brand, name, processor, ram, storage, display, price] = template;
    return {
      name: `${brand} ${name}`,
      brand,
      category,
      image: getMockImage(category, imageIndex),
      gallery: [getMockImage(category, imageIndex), getMockImage(category, imageIndex + 1)],
      shortDescription: "High-performance laptop tuned for productivity, gaming, and creative work.",
      highlights: [processor, `${ram} RAM`, storage, display, "Backlit keyboard", "Wi-Fi 7 ready"],
      specifications: {
        processor,
        ram,
        storage,
        display,
        graphics: price > 150000 ? "RTX 4070 Laptop GPU" : "Integrated / RTX 4060",
        battery: "76Wh",
        weight: "1.8kg",
        os: "Windows 11 Home",
      },
      features: {
        cooling: "Dual fan thermal system",
        ports: "Thunderbolt 4, HDMI 2.1, USB-A, SD Card",
      },
      score: 84,
      badges: ["AI Laptop", "Top Pick"],
      aiRecommended: true,
      trending: true,
      ratings: { average: 4.4, count: 245 },
      priceComparison: createPriceComparison(`${brand} ${name}`, price),
    };
  }

  if (category === "headphones") {
    const [brand, name, drivers, battery, connectivity, feature, price] = template;
    return {
      name: `${brand} ${name}`,
      brand,
      category,
      image: getMockImage(category, imageIndex),
      gallery: [getMockImage(category, imageIndex), getMockImage(category, imageIndex + 1)],
      shortDescription: "Premium over-ear headphones with immersive audio and travel-ready comfort.",
      highlights: [drivers, battery, connectivity, feature],
      specifications: {
        drivers,
        battery,
        connectivity,
        noiseCancellation: feature,
        weight: "260g",
        charging: "USB-C fast charging",
      },
      features: {
        codecs: "AAC, SBC, LDAC",
        appSupport: "Custom EQ and ambient modes",
      },
      score: 80,
      badges: ["Bestseller"],
      bestseller: true,
      ratings: { average: 4.3, count: 431 },
      priceComparison: createPriceComparison(`${brand} ${name}`, price),
    };
  }

  if (category === "watches") {
    const [brand, name, chipset, ram, storage, display, price] = template;
    return {
      name: `${brand} ${name}`,
      brand,
      category,
      image: getMockImage(category, imageIndex),
      gallery: [getMockImage(category, imageIndex), getMockImage(category, imageIndex + 1)],
      shortDescription: "Smartwatch with AMOLED display, wellness tracking, and smart assistant features.",
      highlights: [chipset, display, "GPS + Bluetooth calling", "IP68 water resistance"],
      specifications: {
        chipset,
        ram,
        storage,
        display,
        battery: "Up to 7 days",
        sensors: "SpO2, Heart rate, Sleep, Stress",
        compatibility: "Android / iOS",
      },
      features: {
        workouts: "120+ sports modes",
        build: "Aluminum case with silicone strap",
      },
      score: 78,
      badges: ["Trending"],
      trending: true,
      ratings: { average: 4.1, count: 322 },
      priceComparison: createPriceComparison(`${brand} ${name}`, price),
    };
  }

  const [brand, name, spec1, spec2, spec3, spec4, price] = template;
  return {
    name: `${brand} ${name}`,
    brand,
    category,
    image: getMockImage(category, imageIndex),
    gallery: [getMockImage(category, imageIndex), getMockImage(category, imageIndex + 1)],
    shortDescription: "High-value PC component for builders who want strong thermals, performance, and longevity.",
    highlights: [spec1, spec2, spec3, spec4],
    specifications: {
      primary: spec1,
      secondary: spec2,
      interface: spec3,
      feature: spec4,
      warranty: "3 years",
    },
    features: {
      compatibility: "Built for modern enthusiast systems",
      cooling: "Optimized thermal profile",
    },
    score: 82,
    badges: ["Creator Pick"],
    ratings: { average: 4.5, count: 287 },
    priceComparison: createPriceComparison(`${brand} ${name}`, price),
  };
};

const categoryMap = {
  laptops: "laptops",
  headphones: "headphones",
  watches: "watches",
  "pc-components": "pc-components",
};

const seedProducts = async () => {
  await connectDB();

  for (const [category, items] of Object.entries(mockCatalog)) {
    for (const [index, item] of items.entries()) {
      const product = buildSpecs(categoryMap[category], item, index);
      const slug = slugify(product.name);

      await Product.updateOne(
        { slug },
        {
          $set: {
            ...product,
            slug,
            source: "seed",
          },
        },
        { upsert: true }
      );
    }
  }

  console.log("Seed completed for generated categories.");
  process.exit(0);
};

seedProducts().catch((error) => {
  console.error(error);
  process.exit(1);
});
