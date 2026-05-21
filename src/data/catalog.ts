import tshirts from "@/assets/cat-tshirts.jpg";
import shirts from "@/assets/cat-shirts.jpg";
import hoodies from "@/assets/cat-hoodies.jpg";
import jackets from "@/assets/cat-jackets.jpg";
import jeans from "@/assets/cat-jeans.jpg";
import shoes from "@/assets/cat-shoes.jpg";
import watches from "@/assets/cat-watches.jpg";
import sunglasses from "@/assets/cat-sunglasses.jpg";
import caps from "@/assets/cat-caps.jpg";
import accessories from "@/assets/cat-accessories.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

export type CategorySlug =
  | "t-shirts" | "shirts" | "hoodies" | "jackets" | "jeans"
  | "shoes" | "watches" | "sunglasses" | "caps" | "accessories";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  comparePrice?: number;
  description: string;
  colors: string[];
  sizes: string[];
  images: string[];
  badge?: "new" | "trending" | "sale" | "limited";
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

export const categories: Category[] = [
  { slug: "t-shirts", name: "T-Shirts", tagline: "Everyday essentials", image: tshirts },
  { slug: "shirts", name: "Shirts", tagline: "Crafted in fine cotton", image: shirts },
  { slug: "hoodies", name: "Hoodies", tagline: "Refined comfort", image: hoodies },
  { slug: "jackets", name: "Jackets", tagline: "Outerwear, perfected", image: jackets },
  { slug: "jeans", name: "Jeans", tagline: "Selvedge denim", image: jeans },
  { slug: "shoes", name: "Shoes", tagline: "From oxfords to sneakers", image: shoes },
  { slug: "watches", name: "Watches", tagline: "Mechanical heritage", image: watches },
  { slug: "sunglasses", name: "Sunglasses", tagline: "Italian acetate", image: sunglasses },
  { slug: "caps", name: "Caps", tagline: "Tonal monograms", image: caps },
  { slug: "accessories", name: "Accessories", tagline: "The finishing touch", image: accessories },
];

export const categoryMap: Record<CategorySlug, Category> =
  Object.fromEntries(categories.map(c => [c.slug, c])) as Record<CategorySlug, Category>;

const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const shoeSizes = ["7", "8", "9", "10", "11", "12"];
const waistSizes = ["28", "30", "32", "34", "36", "38"];
const oneSize = ["One Size"];

const make = (
  id: string, slug: string, name: string, category: CategorySlug,
  price: number, image: string, alt: string,
  opts: Partial<Product> = {}
): Product => ({
  id, slug, name, category, price,
  description:
    "Crafted from premium materials and finished by hand in our atelier, this piece embodies the Akash Fashions commitment to timeless menswear. Designed to be worn for years, refined to be worn anywhere.",
  colors: opts.colors ?? ["Navy", "Black", "White"],
  sizes: opts.sizes ?? allSizes,
  images: [image, alt],
  rating: opts.rating ?? 4.7,
  reviewCount: opts.reviewCount ?? 128,
  inStock: true,
  ...opts,
});

export const products: Product[] = [
  // T-Shirts
  make("p01", "atelier-crest-tee", "Atelier Crest Tee", "t-shirts", 1490, tshirts, gallery4, { badge: "new", isNewArrival: true, isFeatured: true }),
  make("p02", "essential-white-tee", "Essential White Tee", "t-shirts", 1190, tshirts, gallery1, { comparePrice: 1490 }),
  make("p03", "midnight-pima-tee", "Midnight Pima Tee", "t-shirts", 1690, tshirts, gallery2, { isTrending: true }),
  make("p04", "monogram-tee", "Monogram Pocket Tee", "t-shirts", 1890, tshirts, gallery4),
  // Shirts
  make("p05", "royal-oxford-shirt", "Royal Oxford Shirt", "shirts", 3990, shirts, gallery2, { isFeatured: true, badge: "new", isNewArrival: true }),
  make("p06", "white-poplin-shirt", "White Poplin Dress Shirt", "shirts", 3490, shirts, gallery1),
  make("p07", "navy-linen-shirt", "Navy Linen Shirt", "shirts", 4290, shirts, gallery3, { isTrending: true }),
  make("p08", "midnight-tuxedo-shirt", "Midnight Tuxedo Shirt", "shirts", 5990, shirts, gallery2, { badge: "limited" }),
  // Hoodies
  make("p09", "atelier-hoodie", "Atelier Heavyweight Hoodie", "hoodies", 4990, hoodies, gallery3, { isFeatured: true, isNewArrival: true, badge: "new" }),
  make("p10", "midnight-zip-hoodie", "Midnight Zip Hoodie", "hoodies", 5490, hoodies, gallery3),
  make("p11", "tonal-crest-hoodie", "Tonal Crest Hoodie", "hoodies", 4790, hoodies, gallery4, { comparePrice: 5990, badge: "sale", isFlashSale: true }),
  // Jackets
  make("p12", "navy-overcoat", "Navy Wool Overcoat", "jackets", 18990, jackets, gallery3, { isFeatured: true, isTrending: true, badge: "trending" }),
  make("p13", "midnight-peacoat", "Midnight Peacoat", "jackets", 14990, jackets, gallery3, { isNewArrival: true }),
  make("p14", "tailored-blazer", "Tailored Wool Blazer", "jackets", 16990, jackets, gallery2),
  make("p15", "leather-bomber", "Navy Leather Bomber", "jackets", 24990, jackets, gallery3, { badge: "limited" }),
  // Jeans
  make("p16", "selvedge-indigo-jeans", "Selvedge Indigo Jeans", "jeans", 5990, jeans, gallery1, { sizes: waistSizes, isFeatured: true, isTrending: true }),
  make("p17", "raw-denim-slim", "Raw Denim Slim", "jeans", 5490, jeans, gallery1, { sizes: waistSizes, isNewArrival: true }),
  make("p18", "black-stretch-jeans", "Black Stretch Jeans", "jeans", 4990, jeans, gallery1, { sizes: waistSizes, comparePrice: 6490, badge: "sale", isFlashSale: true }),
  // Shoes
  make("p19", "oxford-noir", "Oxford Noir Leather Shoe", "shoes", 12990, shoes, gallery4, { sizes: shoeSizes, isFeatured: true }),
  make("p20", "minimal-white-sneaker", "Minimal White Sneaker", "shoes", 8990, shoes, gallery4, { sizes: shoeSizes, isNewArrival: true, badge: "new" }),
  make("p21", "monk-strap-loafer", "Monk Strap Loafer", "shoes", 11490, shoes, gallery4, { sizes: shoeSizes, isTrending: true }),
  make("p22", "chelsea-boot-navy", "Chelsea Boot Navy", "shoes", 13990, shoes, gallery3, { sizes: shoeSizes }),
  // Watches
  make("p23", "azure-automatic", "Azure Automatic", "watches", 22990, watches, gallery4, { sizes: oneSize, isFeatured: true, badge: "trending", isTrending: true }),
  make("p24", "noir-chronograph", "Noir Chronograph", "watches", 28990, watches, gallery4, { sizes: oneSize, isNewArrival: true }),
  make("p25", "heritage-dress-watch", "Heritage Dress Watch", "watches", 19990, watches, gallery4, { sizes: oneSize, comparePrice: 24990, badge: "sale", isFlashSale: true }),
  // Sunglasses
  make("p26", "azure-aviator", "Azure Aviator", "sunglasses", 6990, sunglasses, gallery4, { sizes: oneSize, isFeatured: true, isNewArrival: true, badge: "new" }),
  make("p27", "noir-wayfarer", "Noir Wayfarer", "sunglasses", 5990, sunglasses, gallery4, { sizes: oneSize, isTrending: true }),
  make("p28", "gold-rim-classic", "Gold Rim Classic", "sunglasses", 7990, sunglasses, gallery4, { sizes: oneSize }),
  // Caps
  make("p29", "monogram-cap-navy", "Monogram Cap Navy", "caps", 2490, caps, gallery4, { sizes: oneSize, isNewArrival: true }),
  make("p30", "essential-cap-black", "Essential Cap Black", "caps", 1990, caps, gallery4, { sizes: oneSize, isFeatured: true }),
  make("p31", "crest-cap-white", "Crest Cap White", "caps", 2290, caps, gallery4, { sizes: oneSize, isTrending: true }),
  // Accessories
  make("p32", "italian-leather-belt", "Italian Leather Belt", "accessories", 4990, accessories, gallery4, { sizes: waistSizes, isFeatured: true }),
  make("p33", "silk-pocket-square", "Navy Silk Pocket Square", "accessories", 1990, accessories, gallery2, { sizes: oneSize, isNewArrival: true }),
  make("p34", "gold-cufflinks", "Gold Cufflinks", "accessories", 5990, accessories, gallery4, { sizes: oneSize, isTrending: true, badge: "trending" }),
  make("p35", "leather-bifold-wallet", "Leather Bifold Wallet", "accessories", 6490, accessories, gallery4, { sizes: oneSize }),
  make("p36", "silk-tie-royal", "Royal Blue Silk Tie", "accessories", 3490, accessories, gallery2, { sizes: oneSize, comparePrice: 4490, badge: "sale", isFlashSale: true }),
];

export const productMap: Record<string, Product> =
  Object.fromEntries(products.map(p => [p.slug, p]));

export const galleryImages = [gallery1, gallery2, gallery3, gallery4, tshirts, watches, jackets, sunglasses, accessories];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);