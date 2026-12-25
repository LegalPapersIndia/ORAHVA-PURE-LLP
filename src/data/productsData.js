// Product data for Orahva Pure.
// `price` and `packSizes` are optional. Leave price as null to show "Order on WhatsApp" only.
// Images live in /public/images/ so a missing file never breaks the build.

export const products = [
  {
    id: 1,
    slug: "neem-powder",
    name: "Neem Powder",
    tagline: "Pure green goodness from the neem leaf",
    shortDescription:
      "Finely ground neem leaf powder, carefully dried and processed to keep its natural character.",
    description:
      "Neem has been part of Indian households for generations. Our neem powder is made from carefully selected leaves, shade dried and finely ground so that you receive nothing but pure, natural neem.",
    benefits: [
      "Naturally made, single-ingredient powder",
      "Traditionally valued in everyday self-care rituals",
      "Fine texture that mixes easily",
      "No added colours or preservatives",
    ],
    uses: [
      "Mix with rose water or curd for a simple face pack",
      "Add to hair care masks",
      "Use as part of a traditional herbal bath ritual",
    ],
    image: "/images/neem.png",
    accent: {
      bg: "bg-sage-100",
      text: "text-sage-700",
      dot: "bg-sage-500",
    },
    price: null, // e.g. 199
    packSizes: [], // e.g. ["100g", "250g"]
  },
  {
    id: 2,
    slug: "moringa-powder",
    name: "Moringa Powder",
    tagline: "The leafy superfood, in its purest form",
    shortDescription:
      "Vibrant green moringa leaf powder, gently dried to preserve its colour and aroma.",
    description:
      "Moringa is often called the miracle tree. Our moringa powder is made from fresh, hand picked leaves that are shade dried and milled into a soft, vibrant green powder.",
    benefits: [
      "Pure moringa leaf powder, nothing added",
      "Rich natural green colour and fresh aroma",
      "Easy to add to daily routines",
      "No fillers, no artificial additives",
    ],
    uses: [
      "Stir into smoothies, soups or warm water",
      "Mix into dough, dips or batters",
      "Blend into a simple face or hair mask",
    ],
    image: "/images/moringa.png",
    accent: {
      bg: "bg-sage-50",
      text: "text-sage-600",
      dot: "bg-sage-600",
    },
    price: null,
    packSizes: [],
  },
  {
    id: 3,
    slug: "rose-petal-powder",
    name: "Rose Petal Powder",
    tagline: "Soft, fragrant and delicately pink",
    shortDescription:
      "Finely milled rose petal powder with a gentle floral fragrance.",
    description:
      "Made from carefully selected rose petals, dried naturally and ground into a silky powder. A timeless ingredient for beauty rituals and mindful self-care.",
    benefits: [
      "Made from real rose petals",
      "Naturally soft floral fragrance",
      "Silky fine texture",
      "Free from artificial colour and fragrance",
    ],
    uses: [
      "Mix with milk or honey for a gentle face pack",
      "Add to bath water for a calming soak",
      "Use in homemade beauty and wellness recipes",
    ],
    image: "/images/rose.png",
    accent: {
      bg: "bg-blush-100",
      text: "text-berry-500",
      dot: "bg-blush-400",
    },
    price: null,
    packSizes: [],
  },
  {
    id: 4,
    slug: "orange-peel-powder",
    name: "Orange Peel Powder",
    tagline: "Bright, fresh and naturally citrusy",
    shortDescription:
      "Sun dried orange peel, finely ground into a fresh smelling golden powder.",
    description:
      "We dry premium orange peels naturally and grind them into a fine powder that keeps the bright, uplifting citrus aroma. A simple ingredient with many everyday uses.",
    benefits: [
      "Made from real orange peel",
      "Fresh citrus aroma",
      "Fine, smooth texture",
      "No additives or preservatives",
    ],
    uses: [
      "Combine with curd or honey for a simple face pack",
      "Add a pinch to teas, baking and desserts",
      "Use in homemade scrubs",
    ],
    image: "/images/orange-peel.png",
    accent: {
      bg: "bg-cream-200",
      text: "text-gold-500",
      dot: "bg-gold-400",
    },
    price: null,
    packSizes: [],
  },
   {
    id: 5,
    slug: "blue-pea-powder",
    name: "Blue Pea Butterfly Flower Powder",
    shortName: "Blue Pea",
    tagline: "A touch of natural blue magic",
    shortDescription:
      "Finely ground butterfly pea flower powder that gives a stunning natural blue colour.",
    description:
      "Butterfly pea flowers are known for their striking blue colour. We gently dry the flowers and mill them into a fine powder that adds natural colour to drinks and recipes.",
    benefits: [
      "Made purely from butterfly pea flowers",
      "Beautiful natural blue colour",
      "Turns purple with a drop of lemon",
      "No artificial colouring",
    ],
    uses: [
      "Stir into warm water or tea for a blue drink",
      "Colour desserts, rice and baked goods naturally",
      "Add to mocktails and smoothies",
    ],
    image: "/images/blue-pea.png",
    accent: {
      bg: "bg-blush-50",
      text: "text-berry-500",
      dot: "bg-berry-500",
    },
    price: null,
    packSizes: [],
  },
];

// Helpers
export const getProductBySlug = (slug) =>
  products.find((product) => product.slug === slug);

export const getOtherProducts = (slug, limit = 3) =>
  products.filter((product) => product.slug !== slug).slice(0, limit);