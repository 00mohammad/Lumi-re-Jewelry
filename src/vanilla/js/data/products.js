// Builds a URL Vite can bundle (works in dev and in production build)
const img = (name) =>
  new URL(`../../../../assets/images/${name}`, import.meta.url).href;

// Products shown in the "Collections" section
export const collectionProducts = [
  {
    id: 1,
    name: "Mini Butterfly Stud Earrings",
    price: 549.1,
    image: img("butterfly-stud-earrings.png"),
    alt: "Mini butterfly stud earrings",
    width: 285,
    height: 280,
  },
  {
    id: 2,
    name: "Butterfly Diamond Small Ring",
    price: 949.0,
    image: img("butterfly-diamond-ring.png"),
    alt: "Butterfly diamond small ring",
    width: 286,
    height: 280,
  },
  {
    id: 3,
    name: "Butterfly Diamond Pendant",
    price: 346.0,
    image: img("butterfly-diamond-pendant.png"),
    alt: "Butterfly diamond pendant",
    width: 285,
    height: 280,
  },
  {
    id: 4,
    name: "Butterfly Diamond Small Stud Earrings",
    price: 269.0,
    image: img("butterfly-diamond-stud-earrings.png"),
    alt: "Butterfly diamond small stud earrings",
    width: 286,
    height: 280,
  },
];

// Products shown in the "New Products" section
export const featuredProducts = [
  {
    id: 5,
    name: "Ruby ring",
    price: 15691.0,
    image: img("ruby-ring.png"),
    alt: "Ruby ring",
    width: 298,
    height: 298,
  },
  {
    id: 6,
    name: "Heart necklace",
    price: 10021.0,
    image: img("heart-necklace.png"),
    alt: "Heart necklace",
    width: 298,
    height: 298,
  },
  {
    id: 7,
    name: "Bracelet",
    price: 50001.0,
    image: img("bracelet.png"),
    alt: "Bracelet",
    width: 298,
    height: 298,
  },
  {
    id: 8,
    name: "Brooch",
    price: 14702.0,
    image: img("brooch.png"),
    alt: "Brooch",
    width: 298,
    height: 298,
  },
];

// Formats a number like 15691 -> "15,691.00 $"
export const formatPrice = (price) =>
  `${price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} $`;
