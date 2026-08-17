export type ProductCategory =
  | "cakes"
  | "cupcakes"
  | "cookies"
  | "treat-boxes";

export type ProductOption = {
  id: string;
  label: string;
  values: string[];
};

export type Product = {
  slug: string;
  name: string;
  priceCad: number;
  category: ProductCategory;
  description: string;
  shortDescription: string;
  images: string[];
  options: ProductOption[];
  leadTimeDays: number;
  featured: boolean;
  serves?: string;
};

export const CATEGORIES: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cakes", label: "Cakes" },
  { id: "cupcakes", label: "Cupcakes" },
  { id: "cookies", label: "Cookies" },
  { id: "treat-boxes", label: "Treat Boxes" },
];

export const products: Product[] = [
  {
    slug: "classic-cupcakes",
    name: "Classic Cupcakes",
    priceCad: 24,
    category: "cupcakes",
    shortDescription: "A dozen cupcakes — Cassie offers 120+ flavors.",
    description:
      "A dozen bakery-style cupcakes made from scratch in Cassie’s home kitchen. She is known for 120+ cupcake flavors, so the list here is just a starting point — tell her what you are craving in your inquiry notes.",
    images: [
      "/images/products/cupcakes-floral-box.jpg",
      "/images/products/cupcakes-box-assorted.jpg",
      "/images/products/cupcakes-boxed.jpg",
    ],
    options: [
      {
        id: "flavor",
        label: "Cake flavor",
        values: ["Vanilla", "Chocolate", "Yellow", "Ask about 120+ flavors (notes)"],
      },
      {
        id: "frosting",
        label: "Frosting",
        values: ["Signature buttercream", "Vanilla Buttercream", "Chocolate", "Cream Cheese"],
      },
      {
        id: "quantity",
        label: "Quantity",
        values: ["Half dozen (+$0)", "Dozen"],
      },
    ],
    leadTimeDays: 3,
    featured: true,
    serves: "6–12 people",
  },
  {
    slug: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies",
    priceCad: 18,
    category: "cookies",
    shortDescription: "A dozen chewy, golden chocolate chip cookies.",
    description:
      "Thick, chewy chocolate chip cookies baked the day of your pickup. Made with brown butter notes and plenty of chocolate. A crowd favorite for gift boxes and casual orders.",
    images: ["/images/cookies.svg"],
    options: [
      {
        id: "quantity",
        label: "Quantity",
        values: ["Half dozen", "Dozen"],
      },
      {
        id: "style",
        label: "Style",
        values: ["Classic", "Extra chocolate", "Sea salt finish"],
      },
    ],
    leadTimeDays: 2,
    featured: false,
    serves: "6–12 people",
  },
  {
    slug: "custom-celebration-cake",
    name: "Custom Celebration Cake",
    priceCad: 55,
    category: "cakes",
    shortDescription: "A personalized celebration cake starting at $55.",
    description:
      "A made-to-order celebration cake for birthdays, teacher gifts, and themed parties. Cassie bakes 1/2 sheet storybook cakes and 8\" × 6\" two-tiers — vanilla, chocolate, yellow, or marble layers with signature buttercream or vanilla cheesecake filling. Edible wafer paper and edible images are available for custom themes. The listed price is a starting point for a standard 6\" round; sheet cakes, two-tiers, and specialty finishes are quoted before baking.",
    images: [
      "/images/products/cake-storybook.jpg",
      "/images/products/cake-cow-print.jpg",
      "/images/products/cake-back-to-school.jpg",
    ],
    options: [
      {
        id: "size",
        label: "Size",
        values: [
          '6" round (serves 8–10)',
          '8" round (serves 12–16)',
          '8" × 6" two-tier (custom quote)',
          "1/2 sheet (custom quote)",
        ],
      },
      {
        id: "flavor",
        label: "Flavor",
        values: ["Vanilla", "Chocolate", "Yellow", "Marble", "Mix of layers (notes)"],
      },
      {
        id: "filling",
        label: "Filling",
        values: ["Signature buttercream", "Vanilla cheesecake", "Ask Cassie (notes)"],
      },
      {
        id: "finish",
        label: "Finish",
        values: [
          "Smooth buttercream",
          "Edible image",
          "Edible wafer paper",
          "Custom theme (notes)",
        ],
      },
    ],
    leadTimeDays: 7,
    featured: true,
    serves: "8–30+ people",
  },
  {
    slug: "stuffed-cupcakes",
    name: "Stuffed Cupcakes",
    priceCad: 30,
    category: "cupcakes",
    shortDescription: "Signature stuffed cupcakes with gourmet fillings and toppings.",
    description:
      "Home of the stuffed cupcake — Cassie’s cottage-bakery signature. Filled and finished with rotating gourmet toppings like pistachio chocolate, strawberry crunch, cookie butter, and more. Inquire for the current lineup, or ask about her 120+ cupcake flavors.",
    images: [
      "/images/products/cupcakes-market.jpg",
      "/images/products/cupcakes-display.jpg",
      "/images/products/cupcakes-cereal-box.jpg",
    ],
    options: [
      {
        id: "quantity",
        label: "Quantity",
        values: ["Half dozen", "Dozen"],
      },
      {
        id: "style",
        label: "Style",
        values: [
          "Assorted baker’s choice",
          "Chocolate focused",
          "Fruity focused",
          "Custom mix (notes)",
        ],
      },
    ],
    leadTimeDays: 3,
    featured: true,
    serves: "6–12 people",
  },
  {
    slug: "gourmet-croissants",
    name: "Gourmet Filled Croissants",
    priceCad: 28,
    category: "treat-boxes",
    shortDescription: "Flaky croissants with cream, fruit, cookie butter, or pistachio.",
    description:
      "Buttery croissants finished with decadent fillings and toppings — cream & berry, cookie butter crumble, pistachio chocolate, and more. Perfect boxed for sharing.",
    images: [
      "/images/products/croissants-box.jpg",
      "/images/products/croissants-closeup.jpg",
      "/images/products/croissants-cream.jpg",
      "/images/products/croissants-filled.jpg",
    ],
    options: [
      {
        id: "quantity",
        label: "Quantity",
        values: ["Half dozen", "Dozen"],
      },
      {
        id: "mix",
        label: "Mix",
        values: ["Assorted", "Cream & berry", "Cookie butter", "Pistachio chocolate"],
      },
    ],
    leadTimeDays: 2,
    featured: true,
    serves: "3–8 people",
  },
  {
    slug: "treat-boxes",
    name: "Treat Boxes",
    priceCad: 28,
    category: "treat-boxes",
    shortDescription: "An assortment of cookies, bites, and mini sweets.",
    description:
      "A curated box of homemade treats — cookies, mini brownies, and seasonal bites. Ideal for gifting, hostess presents, or sharing at a small gathering.",
    images: [
      "/images/products/cupcakes-pistachio-box.jpg",
      "/images/products/cupcakes-box-assorted.jpg",
    ],
    options: [
      {
        id: "size",
        label: "Box size",
        values: ["Small", "Medium", "Large"],
      },
      {
        id: "preference",
        label: "Preference",
        values: ["Mixed favorites", "Cookie focused", "Chocolate focused", "Surprise me"],
      },
    ],
    leadTimeDays: 3,
    featured: false,
    serves: "2–6 people",
  },
  {
    slug: "vanilla-layer-cake",
    name: "Vanilla Layer Cake",
    priceCad: 48,
    category: "cakes",
    shortDescription: "Soft vanilla layers with silky buttercream.",
    description:
      "A classic vanilla layer cake with light, fluffy crumb and Cassie’s signature buttercream. Available as a clean finish or with simple piping — a reliable go-to when you want vanilla through and through. Vanilla cheesecake filling is available on custom two-tier orders.",
    images: ["/images/vanilla-cake.svg"],
    options: [
      {
        id: "size",
        label: "Size",
        values: ['6" round', '8" round'],
      },
      {
        id: "frosting",
        label: "Frosting",
        values: ["Vanilla", "Chocolate", "Berry buttercream"],
      },
    ],
    leadTimeDays: 5,
    featured: false,
    serves: "8–16 people",
  },
  {
    slug: "brownie-bites",
    name: "Brownie Bites",
    priceCad: 20,
    category: "cookies",
    shortDescription: "Fudgy bite-size brownies, boxed by the dozen.",
    description:
      "Rich, fudgy brownie bites with a crackly top. Perfect for dessert tables, kids’ parties, or adding to a treat box order.",
    images: ["/images/brownies.svg"],
    options: [
      {
        id: "quantity",
        label: "Quantity",
        values: ["Dozen", "Two dozen"],
      },
      {
        id: "topping",
        label: "Topping",
        values: ["Plain", "Sea salt", "Chocolate drizzle"],
      },
    ],
    leadTimeDays: 2,
    featured: false,
    serves: "6–12 people",
  },
  {
    slug: "sugar-cookie-dozen",
    name: "Decorated Sugar Cookies",
    priceCad: 32,
    category: "cookies",
    shortDescription: "A dozen iced sugar cookies with custom designs.",
    description:
      "Soft sugar cookies finished with royal icing. Share a theme or color palette and Cassie will decorate a dozen to match — great for showers, birthdays, and holidays.",
    images: ["/images/sugar-cookies.svg"],
    options: [
      {
        id: "theme",
        label: "Theme",
        values: ["Birthday", "Floral", "Seasonal", "Custom (describe in notes)"],
      },
      {
        id: "quantity",
        label: "Quantity",
        values: ["Dozen"],
      },
    ],
    leadTimeDays: 5,
    featured: false,
    serves: "6–12 people",
  },
  {
    slug: "mini-cupcake-box",
    name: "Mini Cupcake Box",
    priceCad: 22,
    category: "cupcakes",
    shortDescription: "Two dozen mini cupcakes in mixed flavors.",
    description:
      "Bite-size cupcakes with piped frosting — ideal for dessert tables and kids’ parties. Includes a mix of vanilla and chocolate unless you request otherwise.",
    images: ["/images/products/cupcakes-packaged-3.jpg"],
    options: [
      {
        id: "mix",
        label: "Flavor mix",
        values: ["Vanilla & chocolate", "All vanilla", "All chocolate", "Assorted"],
      },
    ],
    leadTimeDays: 3,
    featured: false,
    serves: "10–20 people",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getProductsByCategory(category: ProductCategory | "all"): Product[] {
  if (category === "all") return products;
  return products.filter((product) => product.category === category);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.includes(q),
  );
}

export function getDefaultOptions(product: Product): Record<string, string> {
  return Object.fromEntries(
    product.options.map((option) => [option.id, option.values[0] ?? ""]),
  );
}

export function maxLeadTimeDays(slugs: string[]): number {
  return slugs.reduce((max, slug) => {
    const product = getProduct(slug);
    return Math.max(max, product?.leadTimeDays ?? 0);
  }, 0);
}
