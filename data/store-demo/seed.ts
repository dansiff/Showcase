export type StoreProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  colors: string[];
  images: { src: string; alt: string }[];
  featured?: boolean;
};

export type StoreReview = {
  id: string;
  productId: string;
  name: string;
  initials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  sampleVerifiedPurchase: boolean;
  image?: { src: string; alt: string };
};

export const storeSeed = {
  name: "Fieldnote Supply",
  tagline: "Thoughtful gear for wherever the day takes you.",
  announcement: "Complimentary shipping on sample orders of $75+",
  returnPolicy: "Sample policy: eligible items may be returned within 30 days.",
  currency: "USD",
  products: [
    {
      id: "commuter-pack",
      name: "The Commuter Pack",
      category: "Bags",
      price: 88,
      compareAtPrice: 110,
      description: "A considered everyday carry with room for work, weekends, and the in-between.",
      details: ["Recycled water-resistant canvas", "Padded 16-inch laptop sleeve", "Two quick-access pockets"],
      colors: ["Juniper", "Sand", "Ink"],
      featured: true,
      images: [
        { src: "/store-demo/commuter-1.jpg", alt: "Olive everyday backpack with a clean utilitarian shape" },
        { src: "/store-demo/commuter-2.jpg", alt: "Backpack detail and durable travel-ready construction" },
        { src: "/store-demo/commuter-3.jpg", alt: "Everyday backpack shown in a natural setting" },
      ],
    },
    {
      id: "weekender-tote",
      name: "Statement Bag Edit",
      category: "Bags",
      price: 72,
      description: "A curated edit of expressive silhouettes for everyday plans and overnight escapes.",
      details: ["Woven, smooth, and printed finishes", "Structured shapes for daily essentials", "Distinctive details for a personal touch"],
      colors: ["Woven", "Black", "Floral"],
      images: [
        { src: "/store-demo/weekender-1.jpg", alt: "Woven structured handbag displayed in warm light" },
        { src: "/store-demo/weekender-2.jpg", alt: "Black quilted shoulder bag with a chain strap" },
        { src: "/store-demo/weekender-3.jpg", alt: "Floral printed structured handbag" },
      ],
    },
    {
      id: "field-bottle",
      name: "Field Bottle",
      category: "Everyday",
      price: 34,
      description: "A double-wall stainless bottle that keeps your daily ritual within reach.",
      details: ["18/8 stainless steel", "Keeps drinks cold up to 24 hours", "Leak-resistant twist cap"],
      colors: ["Sage", "Clay", "Midnight"],
      images: [
        { src: "/store-demo/bottle-1.jpg", alt: "Reusable stainless steel water bottle" },
        { src: "/store-demo/bottle-2.jpg", alt: "Reusable bottle ready for everyday use" },
        { src: "/store-demo/bottle-3.jpg", alt: "Water bottle detail in soft natural light" },
      ],
    },
    {
      id: "daily-journal",
      name: "Daily Field Journal",
      category: "Everyday",
      price: 26,
      description: "A tactile, lay-flat notebook for lists, ideas, and the things worth remembering.",
      details: ["160 pages of 100 gsm paper", "Lay-flat binding", "Recycled paper cover"],
      colors: ["Olive", "Oat", "Rust"],
      images: [
        { src: "/store-demo/journal-2.jpg", alt: "Open notebook pages ready for daily notes" },
        { src: "/store-demo/journal-3.jpg", alt: "Writing in a paper journal at a desk" },
      ],
    },
  ] satisfies StoreProduct[],
  reviews: [
    {
      id: "review-01", productId: "commuter-pack", name: "Morgan R.", initials: "MR", rating: 5, date: "October 2026",
      title: "My everyday bag, finally.",
      body: "Fits my laptop, a notebook, and the things I pick up on the way home without feeling bulky.",
      sampleVerifiedPurchase: true,
      image: { src: "/store-demo/commuter-1.jpg", alt: "Sample customer photo of a commuter backpack" },
    },
    {
      id: "review-02", productId: "commuter-pack", name: "Jamie T.", initials: "JT", rating: 5, date: "September 2026",
      title: "Thoughtful details.",
      body: "The pockets are right where I want them, and it stands up nicely on its own.",
      sampleVerifiedPurchase: true,
    },
    {
      id: "review-03", productId: "weekender-tote", name: "Avery L.", initials: "AL", rating: 4, date: "September 2026",
      title: "A standout everyday bag.",
      body: "A distinctive shape with room for the essentials I bring on a quick trip.",
      sampleVerifiedPurchase: false,
      image: { src: "/store-demo/weekender-1.jpg", alt: "Sample customer photo of a structured statement bag" },
    },
    {
      id: "review-04", productId: "field-bottle", name: "Cameron D.", initials: "CD", rating: 5, date: "August 2026",
      title: "Comes everywhere with me.",
      body: "The finish feels great and it slips into my backpack without leaking.",
      sampleVerifiedPurchase: true,
    },
    {
      id: "review-05", productId: "daily-journal", name: "Riley S.", initials: "RS", rating: 5, date: "August 2026",
      title: "A lovely daily notebook.",
      body: "The paper feels substantial and the binding really does lie flat.",
      sampleVerifiedPurchase: true,
      image: { src: "/store-demo/journal-2.jpg", alt: "Sample customer photo of a paper journal" },
    },
  ] satisfies StoreReview[],
};
