export type IngredientKind = "leaf" | "ice" | "slice" | "berry" | "petal" | "cube" | "sprig";

export type Ingredient = {
  file: string;
  kind: IngredientKind;
  color: string;
  accent?: string;
};

export type Flavor = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  notes: string[];
  price: number;
  word: string;
  theme: {
    bg: string;
    deep: string;
    word: string;
    ink: string;
    accent: string;
    muted: string;
    glass: string;
    onAccent: string;
  };
  liquid: { top: string; bottom: string; cream: string; drizzle: string };
  ingredients: [Ingredient, Ingredient, Ingredient];
};

export const BRAND = "NECTRA";

export const flavors: Flavor[] = [
  {
    id: "green",
    index: "01",
    name: "Green Ritual",
    kicker: "Kiwi · Apple · Spinach Cooler",
    tagline: "Ground yourself in green.",
    description: "Ripe kiwi, crisp green apple and baby spinach, blended over crushed ice with a squeeze of lime.",
    notes: ["Kiwi", "Green Apple", "Spinach"],
    price: 6.25,
    word: "GREEN",
    theme: {
      bg: "#46774a",
      deep: "#2a4d2f",
      word: "#3a6a3f",
      ink: "#f3f7e8",
      accent: "#dbe87c",
      muted: "rgba(243,247,232,0.72)",
      glass: "rgba(20,48,24,0.28)",
      onAccent: "#1f3a22",
    },
    liquid: { top: "#c4dc6a", bottom: "#6f9e3a", cream: "#f3f6e4", drizzle: "#9cc23f" },
    ingredients: [
      { file: "a", kind: "leaf", color: "#5fa83a" },
      { file: "b", kind: "slice", color: "#8fc23d", accent: "#f2f5d0" },
      { file: "c", kind: "ice", color: "#e9f6ee" },
    ],
  },
  {
    id: "mango",
    index: "02",
    name: "Mango Sunrise",
    kicker: "Mango · Passionfruit · Coconut",
    tagline: "A little taste of paradise.",
    description: "Alphonso mango and tart passionfruit swirled with chilled coconut cream for a golden, silky pour.",
    notes: ["Mango", "Passionfruit", "Coconut"],
    price: 6.5,
    word: "MANGO",
    theme: {
      bg: "#f4b73a",
      deep: "#d98f14",
      word: "#eba62a",
      ink: "#3a1d06",
      accent: "#8a3410",
      muted: "rgba(58,29,6,0.7)",
      glass: "rgba(255,240,205,0.32)",
      onAccent: "#fff4e0",
    },
    liquid: { top: "#ffd35a", bottom: "#f08a1c", cream: "#fff6e2", drizzle: "#e0631a" },
    ingredients: [
      { file: "a", kind: "cube", color: "#ffad2e" },
      { file: "b", kind: "slice", color: "#7a3a6b", accent: "#f6c43a" },
      { file: "c", kind: "leaf", color: "#4f9a3c" },
    ],
  },
  {
    id: "berry",
    index: "03",
    name: "Strawberry Crush",
    kicker: "Strawberry · Rose · Vanilla",
    tagline: "Fall for the first sip.",
    description: "Sun-ripened strawberries, a whisper of rose and vanilla yogurt, crushed to order and piled high.",
    notes: ["Strawberry", "Rose", "Vanilla"],
    price: 6.75,
    word: "BERRY",
    theme: {
      bg: "#ee93b1",
      deep: "#d4678e",
      word: "#e57fa2",
      ink: "#4a0b20",
      accent: "#a3123f",
      muted: "rgba(74,11,32,0.7)",
      glass: "rgba(255,230,238,0.34)",
      onAccent: "#fff0f4",
    },
    liquid: { top: "#ff9fbd", bottom: "#d6265a", cream: "#fff1f5", drizzle: "#c4163f" },
    ingredients: [
      { file: "a", kind: "berry", color: "#e0243f", accent: "#3f8a2f" },
      { file: "b", kind: "petal", color: "#f7b8cb" },
      { file: "c", kind: "ice", color: "#fdeef3" },
    ],
  },
  {
    id: "violet",
    index: "04",
    name: "Violet Hour",
    kicker: "Blueberry · Açaí · Lavender",
    tagline: "Drift into something dreamy.",
    description: "Wild blueberries and açaí meet lavender cold foam in a deep, velvety cooler made for slow evenings.",
    notes: ["Blueberry", "Açaí", "Lavender"],
    price: 6.95,
    word: "VIOLET",
    theme: {
      bg: "#5d4fc6",
      deep: "#3c2f9a",
      word: "#5244b8",
      ink: "#f3efff",
      accent: "#d8ccff",
      muted: "rgba(243,239,255,0.72)",
      glass: "rgba(30,20,90,0.3)",
      onAccent: "#2a1f73",
    },
    liquid: { top: "#c9a8f2", bottom: "#6a3fb8", cream: "#f6f0ff", drizzle: "#7d4fd1" },
    ingredients: [
      { file: "a", kind: "berry", color: "#3c3f8f", accent: "#2a2c63" },
      { file: "b", kind: "sprig", color: "#9b7fe0", accent: "#5c8a4a" },
      { file: "c", kind: "ice", color: "#ece8ff" },
    ],
  },
  {
    id: "citrus",
    index: "05",
    name: "Blood Orange Glow",
    kicker: "Blood Orange · Carrot · Ginger",
    tagline: "Bright from the first pour.",
    description: "Cold-pressed blood orange and sweet carrot with a clean kick of ginger. Sunshine, but make it bold.",
    notes: ["Blood Orange", "Carrot", "Ginger"],
    price: 5.95,
    word: "CITRUS",
    theme: {
      bg: "#e05a33",
      deep: "#b53c1b",
      word: "#d34d27",
      ink: "#fff4e8",
      accent: "#ffd79a",
      muted: "rgba(255,244,232,0.74)",
      glass: "rgba(90,20,5,0.26)",
      onAccent: "#5a1a06",
    },
    liquid: { top: "#ff9a4a", bottom: "#c8261c", cream: "#fff3e4", drizzle: "#e2441f" },
    ingredients: [
      { file: "a", kind: "slice", color: "#c8261c", accent: "#ffb27a" },
      { file: "b", kind: "leaf", color: "#3f8a3a" },
      { file: "c", kind: "ice", color: "#fff1e8" },
    ],
  },
];

export const cupSrc = (f: Flavor) => `/juices/${f.id}/cup.webp`;
export const ingredientSrc = (f: Flavor, file: string) => `/juices/${f.id}/${file}.webp`;
export const cupThumbSrc = (f: Flavor) => `/juices/${f.id}/cup-sm.webp`;
export const ingredientSmSrc = (f: Flavor, file: string) => `/juices/${f.id}/${file}-sm.webp`;
