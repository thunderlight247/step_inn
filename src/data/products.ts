// Sample catalog for Step Inn. Prices are illustrative GHS values —
// update them to match the shelf before going live.

export type DepartmentId =
  | "produce"
  | "baby"
  | "cosmetics"
  | "fashion"
  | "electronics"
  | "household"
  | "clearance";

export type Department = {
  id: DepartmentId;
  name: string;
  short: string;
  description: string;
};

export type Product = {
  id: string;
  name: string;
  department: DepartmentId;
  unit: string;
  price: number;
  /** Original price — set for clearance / reduced-price items */
  oldPrice?: number;
  image: string;
  /** "contain" for transparent cut-outs, "cover" for photos */
  fit: "contain" | "cover";
  tags: string[];
};

export const departments: Department[] = [
  {
    id: "produce",
    name: "Fresh Produce & Groceries",
    short: "Groceries",
    description: "Fresh fruit, staples, provisions and drinks.",
  },
  {
    id: "baby",
    name: "Baby & Mother Care",
    short: "Baby & Mother",
    description: "Diapers, wipes, feeding and care essentials.",
  },
  {
    id: "cosmetics",
    name: "Cosmetics & Personal Care",
    short: "Cosmetics",
    description: "Skin, hair, oral care and beauty.",
  },
  {
    id: "fashion",
    name: "Boutique, Fashion & Jewelry",
    short: "Boutique",
    description: "Clothing, shoes, bags and accessories.",
  },
  {
    id: "electronics",
    name: "Phones, Accessories & Electronics",
    short: "Electronics",
    description: "Phones, audio, chargers and gadgets.",
  },
  {
    id: "household",
    name: "Household & Home Goods",
    short: "Household",
    description: "Cleaning, storage and everyday home items.",
  },
  {
    id: "clearance",
    name: "Clearance & Reduced-Price Deals",
    short: "Clearance",
    description: "Reduced prices while stocks last.",
  },
];

const local = (path: string) => `/images/products/${path}.webp`;
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=600&q=70`;

export const products: Product[] = [
  // ── Fresh Produce & Groceries ─────────────────────────────
  { id: "pr-pineapple", name: "Fresh Pineapple", department: "produce", unit: "Each", price: 15, image: local("fruits/pineapple"), fit: "contain", tags: ["fruit", "pineapple", "fresh"] },
  { id: "pr-avocado", name: "Ripe Avocados", department: "produce", unit: "Pack of 3", price: 12, image: local("fruits/avocados"), fit: "contain", tags: ["fruit", "avocado", "pear", "fresh"] },
  { id: "pr-lemons", name: "Fresh Lemons", department: "produce", unit: "Pack of 6", price: 10, image: local("fruits/lemons"), fit: "contain", tags: ["fruit", "lemon", "fresh"] },
  { id: "pr-rice", name: "Jasmine Rice", department: "produce", unit: "5 kg bag", price: 165, image: local("essentials/rice"), fit: "contain", tags: ["rice", "staples", "grain"] },
  { id: "pr-oil", name: "Vegetable Cooking Oil", department: "produce", unit: "1 L bottle", price: 42, image: local("essentials/oil"), fit: "contain", tags: ["oil", "cooking", "staples"] },
  { id: "pr-sugar", name: "Granulated Sugar", department: "produce", unit: "1 kg", price: 22, image: local("essentials/sugar2"), fit: "contain", tags: ["sugar", "baking", "staples"] },
  { id: "pr-tomato", name: "Tomato Paste", department: "produce", unit: "400 g tin", price: 14, image: local("canneds/tomato-sauce"), fit: "contain", tags: ["tomato", "paste", "tin", "canned"] },
  { id: "pr-sardines", name: "Sardines in Tomato Sauce", department: "produce", unit: "125 g tin", price: 18, image: local("canneds/sardines"), fit: "contain", tags: ["sardine", "fish", "tin", "canned"] },
  { id: "pr-eggs", name: "Fresh Eggs", department: "produce", unit: "Crate of 30", price: 85, image: local("eggs/eggs"), fit: "contain", tags: ["eggs", "crate", "protein"] },
  { id: "pr-milk", name: "Fresh Milk", department: "produce", unit: "1 L", price: 30, image: local("full-fridge/milk"), fit: "contain", tags: ["milk", "dairy", "breakfast"] },
  { id: "pr-water", name: "Bottled Water", department: "produce", unit: "12 × 500 ml", price: 30, image: local("essentials/water"), fit: "contain", tags: ["water", "drink", "pack"] },
  { id: "pr-mango", name: "Mango Juice", department: "produce", unit: "1 L", price: 28, image: local("beverages/mango-juice"), fit: "contain", tags: ["juice", "mango", "drink"] },

  // ── Baby & Mother Care ────────────────────────────────────
  { id: "bb-diapers", name: "Baby Diapers, Size 3", department: "baby", unit: "Pack of 44", price: 145, image: unsplash("photo-1519689680058-324335c77eba"), fit: "cover", tags: ["diapers", "nappies", "baby"] },
  { id: "bb-wipes", name: "Gentle Baby Wipes", department: "baby", unit: "Pack of 80", price: 25, image: unsplash("photo-1515488042361-ee00e0ddd4e4"), fit: "cover", tags: ["wipes", "baby"] },
  { id: "bb-cereal", name: "Infant Cereal", department: "baby", unit: "400 g", price: 55, image: unsplash("photo-1612540139150-4b5f5ec8bd17"), fit: "cover", tags: ["cereal", "baby food", "infant"] },
  { id: "bb-lotion", name: "Baby Lotion", department: "baby", unit: "200 ml", price: 35, image: unsplash("photo-1555252333-9f8e92e65df9"), fit: "cover", tags: ["lotion", "baby", "skin"] },
  { id: "bb-bottles", name: "Feeding Bottle Set", department: "baby", unit: "Set of 3", price: 60, image: unsplash("photo-1590080875515-8a3a8dc5735e"), fit: "cover", tags: ["feeding", "bottle", "baby"] },
  { id: "bb-pads", name: "Maternity Pads", department: "baby", unit: "Pack of 10", price: 22, image: unsplash("photo-1584515933487-779824d29309"), fit: "cover", tags: ["maternity", "mother", "pads"] },

  // ── Cosmetics & Personal Care ─────────────────────────────
  { id: "cs-shea", name: "Shea Butter Body Lotion", department: "cosmetics", unit: "400 ml", price: 48, image: unsplash("photo-1556228578-8c89e6adf883"), fit: "cover", tags: ["lotion", "shea", "skin", "body"] },
  { id: "cs-soap", name: "Moisturising Bar Soap", department: "cosmetics", unit: "Pack of 3", price: 20, image: local("cleaning/soap"), fit: "contain", tags: ["soap", "bath", "body"] },
  { id: "cs-hair", name: "Hair Care Kit", department: "cosmetics", unit: "Kit", price: 45, image: unsplash("photo-1526947425960-945c6e72858f"), fit: "cover", tags: ["hair", "relaxer", "cream"] },
  { id: "cs-deo", name: "Roll-On Deodorant", department: "cosmetics", unit: "50 ml", price: 25, image: unsplash("photo-1571781926291-c477ebfd024b"), fit: "cover", tags: ["deodorant", "roll-on"] },
  { id: "cs-toothpaste", name: "Fluoride Toothpaste", department: "cosmetics", unit: "150 g", price: 18, image: unsplash("photo-1607613009820-a29f7bb81c04"), fit: "cover", tags: ["toothpaste", "oral care"] },
  { id: "cs-lipstick", name: "Matte Lipstick", department: "cosmetics", unit: "Each", price: 30, image: unsplash("photo-1586495777744-4413f21062fa"), fit: "cover", tags: ["lipstick", "makeup", "beauty"] },

  // ── Boutique, Fashion & Jewelry ───────────────────────────
  { id: "fs-shirt", name: "Men's Casual Shirt", department: "fashion", unit: "Sizes M–XL", price: 120, image: unsplash("photo-1596755094514-f87e34085b2c"), fit: "cover", tags: ["shirt", "men", "clothing"] },
  { id: "fs-handbag", name: "Ladies' Handbag", department: "fashion", unit: "Each", price: 180, image: unsplash("photo-1584917865442-de89df76afa3"), fit: "cover", tags: ["bag", "handbag", "ladies"] },
  { id: "fs-sneakers", name: "Everyday Sneakers", department: "fashion", unit: "Sizes 38–45", price: 250, image: unsplash("photo-1542291026-7eec264c27ff"), fit: "cover", tags: ["shoes", "sneakers", "footwear"] },
  { id: "fs-necklace", name: "Gold-Tone Necklace", department: "fashion", unit: "Each", price: 95, image: unsplash("photo-1599643478518-a784e5dc4c8f"), fit: "cover", tags: ["jewelry", "necklace", "gold"] },
  { id: "fs-watch", name: "Classic Wristwatch", department: "fashion", unit: "Each", price: 160, image: unsplash("photo-1523275335684-37898b6baf30"), fit: "cover", tags: ["watch", "accessory"] },
  { id: "fs-scarf", name: "Printed Head Wrap", department: "fashion", unit: "Each", price: 40, image: unsplash("photo-1601924994987-69e26d50dc26"), fit: "cover", tags: ["scarf", "head wrap", "ladies"] },

  // ── Phones, Accessories & Electronics ─────────────────────
  { id: "el-phone", name: "Android Smartphone, 64 GB", department: "electronics", unit: "Dual SIM", price: 1450, image: unsplash("photo-1511707171634-5f897ff02aa9"), fit: "cover", tags: ["phone", "smartphone", "android"] },
  { id: "el-earbuds", name: "Wireless Earbuds", department: "electronics", unit: "Bluetooth 5.3", price: 220, image: unsplash("photo-1590658268037-6bf12165a8df"), fit: "cover", tags: ["earbuds", "bluetooth", "audio"] },
  { id: "el-powerbank", name: "Power Bank, 20,000 mAh", department: "electronics", unit: "Dual USB", price: 190, image: unsplash("photo-1609091839311-d5365f9ff1c5"), fit: "cover", tags: ["power bank", "battery", "charger"] },
  { id: "el-charger", name: "USB-C Fast Charger", department: "electronics", unit: "25 W", price: 75, image: unsplash("photo-1583863788434-e58a36330cf0"), fit: "cover", tags: ["charger", "usb-c", "cable"] },
  { id: "el-headphones", name: "Over-Ear Headphones", department: "electronics", unit: "Wireless", price: 260, image: unsplash("photo-1505740420928-5e560c06d30e"), fit: "cover", tags: ["headphones", "audio"] },
  { id: "el-smartwatch", name: "Fitness Smartwatch", department: "electronics", unit: "Each", price: 350, image: unsplash("photo-1546868871-7041f2a55e12"), fit: "cover", tags: ["smartwatch", "watch", "fitness"] },

  // ── Household & Home Goods ────────────────────────────────
  { id: "hh-broom", name: "Household Broom", department: "household", unit: "Each", price: 20, image: local("cleaning/broom"), fit: "contain", tags: ["broom", "cleaning", "sweep"] },
  { id: "hh-bucket", name: "Plastic Bucket", department: "household", unit: "20 L", price: 35, image: local("cleaning/bucket"), fit: "contain", tags: ["bucket", "plastic", "storage"] },
  { id: "hh-mop", name: "Floor Mop", department: "household", unit: "Each", price: 45, image: local("cleaning/mop"), fit: "contain", tags: ["mop", "cleaning", "floor"] },
  { id: "hh-sponge", name: "Kitchen Sponges", department: "household", unit: "Pack of 5", price: 12, image: local("cleaning/sponge"), fit: "contain", tags: ["sponge", "kitchen", "dishes"] },
  { id: "hh-bags", name: "Refuse Bags", department: "household", unit: "Roll of 20", price: 18, image: local("cleaning/garbage-bag"), fit: "contain", tags: ["refuse", "bin bags", "rubbish"] },
  { id: "hh-towels", name: "Paper Towels", department: "household", unit: "2 rolls", price: 25, image: local("essentials/paper-towel"), fit: "contain", tags: ["paper", "towel", "kitchen"] },
  { id: "hh-antiseptic", name: "Antiseptic Liquid", department: "household", unit: "500 ml", price: 38, image: local("cleaning/antiseptic"), fit: "contain", tags: ["antiseptic", "disinfectant", "cleaning"] },

  // ── Clearance & Reduced-Price Deals ───────────────────────
  { id: "cl-yoghurt", name: "Fruit Yoghurt", department: "clearance", unit: "500 g", price: 18, oldPrice: 25, image: local("offers/yogurt"), fit: "contain", tags: ["yoghurt", "yogurt", "dairy", "deal"] },
  { id: "cl-apples", name: "Red Apples", department: "clearance", unit: "Pack of 6", price: 28, oldPrice: 40, image: local("offers/apples"), fit: "contain", tags: ["apple", "fruit", "deal"] },
  { id: "cl-watermelon", name: "Watermelon", department: "clearance", unit: "Each", price: 25, oldPrice: 35, image: local("offers/watermelon"), fit: "contain", tags: ["watermelon", "fruit", "deal"] },
  { id: "cl-macaroni", name: "Macaroni", department: "clearance", unit: "500 g", price: 14, oldPrice: 20, image: local("offers/macaroni"), fit: "contain", tags: ["pasta", "macaroni", "deal"] },
  { id: "cl-earphones", name: "Wired Earphones", department: "clearance", unit: "3.5 mm", price: 35, oldPrice: 60, image: unsplash("photo-1484704849700-f032a568e944"), fit: "cover", tags: ["earphones", "audio", "deal"] },
  { id: "cl-spray", name: "Body Spray", department: "clearance", unit: "150 ml", price: 30, oldPrice: 45, image: unsplash("photo-1541643600914-78b084683601"), fit: "cover", tags: ["perfume", "body spray", "deal"] },
  { id: "cl-tee", name: "Plain Cotton T-Shirt", department: "clearance", unit: "Sizes S–XL", price: 35, oldPrice: 60, image: unsplash("photo-1521572163474-6864f9cf17ab"), fit: "cover", tags: ["t-shirt", "clothing", "deal"] },
];

export const productMap: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.id, p]),
);

export const departmentMap: Record<DepartmentId, Department> = Object.fromEntries(
  departments.map((d) => [d.id, d]),
) as Record<DepartmentId, Department>;

export function discountPercent(product: Product): number {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}
