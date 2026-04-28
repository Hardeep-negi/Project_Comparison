const cloudinaryFallbacks = {
  laptops: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80",
  ],
  headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?auto=format&fit=crop&w=1200&q=80",
  ],
  watches: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1200&q=80",
  ],
  "pc-components": [
    "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80",
  ],
};

export const mockCatalog = {
  laptops: [
    ["ASUS", "Vivobook 16X OLED", "Intel Core Ultra 7", "16GB", "1TB SSD", "16-inch 3.2K OLED", 89990],
    ["Lenovo", "Legion Slim 5i", "Intel Core i7 14650HX", "16GB", "1TB SSD", "16-inch WQXGA 165Hz", 124990],
    ["HP", "Spectre x360 14", "Intel Core Ultra 7", "16GB", "1TB SSD", "14-inch 2.8K OLED", 139990],
    ["Dell", "XPS 14 Creator", "Intel Core Ultra 9", "32GB", "1TB SSD", "14.5-inch OLED", 184990],
    ["Acer", "Predator Helios Neo 16", "Intel Core i9 14900HX", "16GB", "1TB SSD", "16-inch 240Hz", 154990],
    ["MSI", "Stealth 14 Studio", "Intel Core Ultra 7", "32GB", "1TB SSD", "14-inch QHD+", 169990],
  ],
  headphones: [
    ["Sony", "WH-1000XM6", "30mm Dynamic", "40h", "Bluetooth 5.4", "Active Noise Cancellation", 32990],
    ["JBL", "Tour One M3", "40mm", "50h", "Bluetooth 5.3", "Spatial Audio", 24990],
    ["Boat", "Nirvana Atlas", "40mm", "70h", "Bluetooth 5.3", "Hi-Res Audio", 6999],
    ["Razer", "Barracuda X Pro", "TriForce 50mm", "45h", "2.4GHz + BT", "Gaming ANC", 14999],
  ],
  watches: [
    ["Apple", "Watch Series 10", "S10 SiP", "2GB", "64GB", "1.9-inch LTPO", 48990],
    ["Samsung", "Galaxy Watch Ultra", "Exynos W1000", "2GB", "32GB", "1.5-inch AMOLED", 42999],
    ["Noise", "ColorFit Pro Max", "Quad Core", "1GB", "8GB", "1.85-inch AMOLED", 6999],
    ["Amazfit", "Balance Active", "Dual-core", "1GB", "4GB", "1.5-inch AMOLED", 14999],
  ],
  "pc-components": [
    ["Intel", "Core i9-14900K", "24 Cores", "125W", "LGA1700", "6.0GHz Boost", 53999],
    ["AMD", "Ryzen 9 9950X", "16 Cores", "170W", "AM5", "5.7GHz Boost", 61999],
    ["NVIDIA", "GeForce RTX 5080", "16GB GDDR7", "360W", "PCIe 5.0", "DLSS 4", 119999],
    ["Corsair", "Vengeance RGB 32GB Kit", "DDR5-6000", "32GB", "CL30", "XMP/EXPO", 13499],
    ["Logitech", "G Pro X Superlight Board", "Hot Swap", "Wireless", "65%", "Esports Grade", 17999],
  ],
};

export const getMockImage = (category, index) => {
  const images = cloudinaryFallbacks[category];
  return images[index % images.length];
};
