export type Source = {
  flavorId: string;
  ingredient: number;
  name: string;
  origin: string;
  line: string;
  facts: string[];
  stat: { value: string; label: string };
};

export const sources: Source[] = [
  {
    flavorId: "green",
    ingredient: 1,
    name: "Kiwi",
    origin: "Bay of Plenty, New Zealand",
    line: "Picked soft-ripe from family orchards and pressed whole, skin and all, for that bright green snap.",
    facts: ["Hand-sorted daily", "Whole fruit, skin-on", "Paired with baby spinach"],
    stat: { value: "06h", label: "orchard to press" },
  },
  {
    flavorId: "mango",
    ingredient: 0,
    name: "Alphonso Mango",
    origin: "Ratnagiri, India",
    line: "The king of mangoes. Saffron-gold flesh, almost no fibre and a perfume you can smell across the room.",
    facts: ["Tree-ripened", "Single-season harvest", "Paired with passionfruit"],
    stat: { value: "01", label: "variety, no blends" },
  },
  {
    flavorId: "berry",
    ingredient: 0,
    name: "Strawberries",
    origin: "Huelva, Spain",
    line: "Sun-sweet berries picked at full red, crushed the same morning so nothing sweet gets lost.",
    facts: ["Picked at full colour", "Crushed to order", "Paired with rose & vanilla"],
    stat: { value: "12h", label: "field to cup" },
  },
  {
    flavorId: "violet",
    ingredient: 0,
    name: "Wild Blueberries",
    origin: "Nova Scotia, Canada",
    line: "Small, dark and intensely flavoured. Wild berries carry twice the colour of cultivated ones.",
    facts: ["Wild-harvested", "Flash-frozen at peak", "Paired with açaí & lavender"],
    stat: { value: "2×", label: "the colour" },
  },
  {
    flavorId: "citrus",
    ingredient: 0,
    name: "Blood Oranges",
    origin: "Sicily, Italy",
    line: "Grown on the slopes of Etna, where cold nights paint the flesh that deep ruby red.",
    facts: ["Volcanic-soil grown", "Cold-pressed, never heated", "Paired with carrot & ginger"],
    stat: { value: "100%", label: "cold-pressed" },
  },
];

export const stats = [
  { value: 6, suffix: "h", label: "Farm to press, on average" },
  { value: 42, suffix: "", label: "Partner growers" },
  { value: 0, suffix: "", label: "Concentrates or powders" },
  { value: 100, suffix: "%", label: "Cold-pressed, never heated" },
];

export const promises = ["Cold-pressed", "Made to order", "Whole fruit", "No concentrates", "Poured loud"];
