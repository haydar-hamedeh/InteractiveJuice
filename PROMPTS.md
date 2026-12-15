# NECTRA — Image prompts (ChatGPT)

20 images total: 5 cups + 15 ingredients (3 per flavour).
The site already runs with built-in stand-in art. Each PNG you drop in replaces its stand-in automatically on reload.

These same 20 files feed every section: hero, flavour tape, menu cards, and the "Good things" ingredient cards. No extra images needed.
The ingredient cards show these files large (up to ~600px), so generate the ingredients at full 1024×1024 and keep them sharp:
- Green → `b.png` (kiwi slice)
- Mango → `a.png` (mango cube) — optional upgrade: make it a halved Alphonso mango for a hero shot
- Berry → `a.png` (strawberry)
- Violet → `a.png` (blueberry)
- Citrus → `a.png` (blood orange slice)

## Where to save files

```
public/juices/green/   cup.png  a.png  b.png  c.png
public/juices/mango/   cup.png  a.png  b.png  c.png
public/juices/berry/   cup.png  a.png  b.png  c.png
public/juices/violet/  cup.png  a.png  b.png  c.png
public/juices/citrus/  cup.png  a.png  b.png  c.png
```

## Rules that make the switch look smooth

1. **Same framing on all 5 cups.** Same camera angle, same cup size in frame, same position. If one cup is bigger or lower, the swap jumps.
2. **Transparent background.** Ask for "transparent background PNG". If ChatGPT gives a solid background instead, remove it (Canva background remover or remove.bg).
3. **Portrait 1024×1536** for cups, **square 1024×1024** for ingredients.
4. Do the green cup first. Then, in the same chat, say: "Same cup, same framing, same lighting, now for flavour X" so the set stays consistent.

---

## Cups

### Shared style block (paste at the start of every cup prompt)

> Ultra-realistic commercial product photo of a single tall clear plastic cold-drink cup with a domed lid and a straw, shot straight-on at eye level, cup centred and filling about 85% of the frame height. Thick whipped cream topping under the dome with a glossy drizzle. Condensation droplets on the cup. A round dark brand badge on the front of the cup with the word "NECTRA" in bold condensed white capitals and a small leaf icon above it. A dynamic liquid splash curling out from both sides of the cup, frozen mid-air. Soft studio key light from top left, crisp rim light, high detail, premium beverage advertising style. Transparent background, PNG, no shadow on the ground, no text other than the badge. Portrait 1024x1536.

### 1. Green Ritual → `green/cup.png`
> [style block] The drink is a pale lime-green kiwi, green apple and spinach cooler with visible ice cubes and darker green swirls through it. Green matcha-coloured drizzle on the cream. Dark forest-green straw. Bright green juice splash.

### 2. Mango Sunrise → `mango/cup.png`
> [style block] The drink is a golden-orange mango and passionfruit smoothie with coconut cream swirls, passionfruit seeds visible at the bottom. Orange mango drizzle on the cream. Deep amber straw. Glossy golden mango splash.

### 3. Strawberry Crush → `berry/cup.png`
> [style block] The drink is a pink strawberry rose smoothie with red strawberry puree layered at the bottom and creamy pink above. Red strawberry drizzle and a fresh strawberry on top of the cream. Deep raspberry straw. Pink-red strawberry splash.

### 4. Violet Hour → `violet/cup.png`
> [style block] The drink is a lavender-purple blueberry and açaí cooler with creamy lilac swirls and crushed blueberries visible. Three fresh blueberries and a small lavender sprig on the cream. Deep indigo straw. Violet berry splash.

### 5. Blood Orange Glow → `citrus/cup.png`
> [style block] The drink is a deep red-orange blood orange, carrot and ginger juice with ice cubes, gradient from bright orange at the top to ruby red at the bottom. No cream topping, flat clear lid instead of the dome is fine. A blood orange wheel on the rim. Deep red straw. Orange juice splash.

---

## Ingredients (floating elements)

### Shared style block (paste at the start of every ingredient prompt)

> Ultra-realistic macro product photo of a single [ITEM], floating, slightly rotated, sharp focus, fresh and glossy with tiny water droplets, soft studio light from top left. Isolated on a transparent background, PNG, no shadow, no surface, nothing else in frame. Square 1024x1024, object fills about 70% of the frame.

| File | [ITEM] |
|------|--------|
| `green/a.png` | fresh green mint/tea leaf |
| `green/b.png` | kiwi slice, cross-section |
| `green/c.png` | clear ice cube |
| `mango/a.png` | glossy mango cube |
| `mango/b.png` | passionfruit cut in half showing seeds |
| `mango/c.png` | fresh green leaf |
| `berry/a.png` | ripe strawberry with green top |
| `berry/b.png` | pink rose petal |
| `berry/c.png` | clear ice cube |
| `violet/a.png` | fresh blueberry |
| `violet/b.png` | lavender sprig |
| `violet/c.png` | clear ice cube |
| `citrus/a.png` | blood orange slice, cross-section |
| `citrus/b.png` | fresh green leaf |
| `citrus/c.png` | clear ice cube |

Tip: the 4 ice cubes can be the same image copied into each folder.

**Full copy-paste prompts for every particle are in [PARTICLES.md](PARTICLES.md).**

---

## After generating

- Keep each cup under ~400 KB. If they're bigger, ask Claude to convert the set to WebP and switch the paths in `lib/flavors.ts`.
- If a cup sits too high/low or too big/small compared to the others, crop it in any editor so the cup bottom touches the same spot in every file.
