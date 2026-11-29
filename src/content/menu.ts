/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  OPAL MENU: the official menu, transcribed from Opal's printed menu (Menu_2.pdf)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Prices are in KES. To change a price, edit the number. To add a dish, copy a
 *  line inside the right group. Photos live in /public/images/menu (from the menu).
 *
 *  Helpers:
 *    i(name, price, desc?, extras?)            → a dish with one price
 *    v(name, [["Single",250],["Double",300]])   → a dish with sizes / portions
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { media, type Media } from "./media";

export type Tag = "veg" | "spicy" | "signature" | "kids" | "shareable" | "iced" | "hot";
export type Variant = { label: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  /** Single price (KES). When `variants` exist, this is the lowest one. */
  price: number;
  variants?: Variant[];
  description?: string;
  photo?: Media;
  tags?: Tag[];
  section: SectionId;
  group: string;
};

export type MenuGroup = { title: string; note?: string; items: MenuItem[] };

export type SectionId =
  | "coffee" | "tea" | "cold" | "breakfast" | "mains" | "grill"
  | "pizza" | "chicken-chips" | "platters" | "kids" | "bakery" | "sides";

export type MenuSection = {
  id: SectionId;
  label: string;
  /** Short label for the dial and the mobile rail. */
  short: string;
  blurb: string;
  note?: string;
  /** Brand backdrop used behind the chapter. */
  tone: "green" | "orange" | "mocha";
  hero: Media;
  /** Column labels when most items share sizes (e.g. Single / Double). */
  sizes?: [string, string];
  groups: MenuGroup[];
};

const m = (name: string, alt: string) => media(`/images/menu/${name}.webp`, alt);

/* ── Photos (all from Opal's own menu photography) ─────────────────────── */
const P = {
    cappuccinoCut: m("cappuccino-cutout", "Cappuccino with latte art"),
  latte: m("latte", "Single latte in a tall glass on a mocha backdrop"),
  latteCroissant: m("latte-croissant", "Latte served with a croissant on a green backdrop"),
  mojitos: m("mojitos", "Four mojitos in red, green, blue and orange with mint and lime"),
  mojitosWide: m("mojitos-wide", "Line-up of Opal mojitos"),
  opalBreakfast: m("opal-breakfast", "Opal Breakfast: eggs, sausages, home fries, beans and toast"),
  opalCombo: m("opal-breakfast-combo", "Opal Breakfast Combo with eggs, sausages, wedges and a hot drink"),
  pancake: m("pancake", "Single fluffy pancake with syrup"),
  pancakeStack: m("pancake-stack", "Fluffy pancake stack with chocolate sauce"),
  crepes: m("crepes", "Homemade crepes drizzled with chocolate"),
  burrito: m("burrito", "Breakfast burrito with home fries and salsa"),
  rolex: m("rolex", "Rolex: egg rolled in a golden chapati"),
  beefStew: m("beef-stew", "Beef stew with ugali and spinach"),
  chickenStew: m("chicken-stew", "Chicken stew with rice and spinach"),
  sirloin: m("sirloin-steak", "Grilled sirloin steak with fries and salsa"),
  grilledBreast: m("grilled-chicken-breast", "Grilled chicken breast with rice and spinach"),
  mushroomBreast: m("mushroom-chicken-breast", "Chicken breast in creamy mushroom sauce"),
  stirFry: m("beef-stir-fry", "Beef stir-fry with peppers and rice"),
  roastChicken: m("roast-chicken", "Quarter roast chicken with fries"),
  loadedFries: m("loaded-fries", "Loaded fries with chicken, cheese and sauce"),
  biryani: m("chicken-biryani", "Chicken biryani"),
  pilau: m("pilau", "Special pilau with salsa"),
  wings: m("wings", "Chicken wings with fries and coleslaw"),
  chips: m("chips", "Regular chips"),
  homeFries: m("home-fries", "Home fries"),
  parsleyWedges: m("parsley-wedges", "Parsley wedges"),
  chipsSausage: m("chips-sausage", "Chips and sausage"),
  chipsMasala: m("chips-masala", "Chips masala"),
  chipsMasalaSausage: m("chips-masala-sausage", "Chips masala with sausage"),
  friedChicken: m("fried-chicken", "Crispy fried chicken with fries"),
  sausages: m("sausages", "Two beef sausages"),
  croissant: m("croissant", "Plain croissant on an Opal plate"),
  steakPie: m("steak-pie", "Steak pie"),
  chickenPie: m("chicken-pie", "Chicken pie"),
  muffin: m("muffin-cutout", "Vanilla muffin in a red paper case"),
  caramelCake: m("caramel-cake", "Slice of caramel cake"),
  passionCake: m("passion-cake", "Slice of passion cake"),
  blackForest: m("black-forest", "Black forest cake"),
  pizza: m("pizza-cutout", "Chicken and mushroom pizza on a wooden board"),
  pizzaSupreme: m("pizza-supreme", "Opal Supreme pizza"),
  wrapStrip: m("wrap-chicken-strip", "Crispy chicken strip wrap with fries"),
  wrapTeriyaki: m("wrap-teriyaki", "Teriyaki wrap"),
  platter3: m("platter-3", "Family platter 3 with chicken, sausage, rice, chapati and fruit"),
  platter: m("platter-cutout", "Opal sharing platter with beef, pilau, chapati, wings and fruit"),
};
export const menuPhotos = P;

/* ── Builders ──────────────────────────────────────────────────────────── */
type Extra = { photo?: Media; tags?: Tag[] };
type Draft = Omit<MenuItem, "id" | "section" | "group">;
const i = (name: string, price: number, description?: string, x: Extra = {}): Draft => ({ name, price, description, ...x });
const v = (name: string, variants: [string, number][], description?: string, x: Extra = {}): Draft => ({
  name,
  price: Math.min(...variants.map(([, p]) => p)),
  variants: variants.map(([label, price]) => ({ label, price })),
  description,
  ...x,
});
const sd = (single: number, double: number): [string, number][] => [["Single", single], ["Double", double]];
const ml = (medium: number, large: number): [string, number][] => [["Medium", medium], ["Large", large]];
const pcs = (six: number, twelve: number): [string, number][] => [["6 pc", six], ["12 pc", twelve]];
const g = (title: string, items: Draft[], note?: string) => ({ title, note, items });

type SectionDraft = Omit<MenuSection, "groups"> & { groups: { title: string; note?: string; items: Draft[] }[] };

const draft: SectionDraft[] = [
  {
    id: "coffee", label: "Hot Coffee", short: "Coffee", tone: "mocha", hero: P.cappuccinoCut, sizes: ["Single", "Double"],
    blurb: "Espresso pulled to order, steamed milk poured to a heart. Most come as a single or a double.",
    groups: [g("Espresso bar", [
      v("Espresso", sd(180, 220), "A short, intense shot."),
      i("Americano", 220, "Espresso lengthened with hot water."),
      v("Cappuccino", sd(250, 300), "Espresso, steamed milk and a deep cap of foam.", { photo: P.cappuccinoCut }),
      v("Caffe Latte", sd(300, 400), "Espresso and silky steamed milk, finished with latte art.", { photo: P.latte }),
      v("Mocha", sd(300, 400), "Espresso, chocolate and steamed milk."),
      i("Cortado", 300, "Espresso cut with an equal splash of warm milk."),
      i("Macchiato", 230, "Espresso marked with a spoon of foam."),
      i("White Coffee", 250),
    ]), g("Flavoured lattes & mochas", [
      v("Vanilla Latte", sd(350, 450)),
      v("Hot Hazelnut Latte", sd(350, 450)),
      v("Hot Caramel Latte", sd(350, 450)),
      v("Caramel Mocha", sd(350, 450)),
      v("Peppermint Mocha", sd(350, 450)),
      v("Mint Mocha", sd(350, 450)),
    ]), g("Chocolate", [
      i("White Chocolate", 270),
      i("Black Chocolate", 200),
    ])],
  },
  {
    id: "tea", label: "Tea & Dawa", short: "Tea", tone: "orange", hero: P.latteCroissant,
    blurb: "Kenyan chai by the cup or the pot, herbal brews and our warming dawa.",
    groups: [g("Tea", [
      i("African Tea", 180, "Classic Kenyan milky chai."),
      i("African Tea Spiced", 250, "Chai brewed with warming spices.", { tags: ["spicy"] }),
      i("African Tea Pot", 350, "A pot to share."),
      i("African Masala Tea Pot", 400, "A pot of masala-spiced chai to share.", { tags: ["spicy"] }),
      i("Black Tea", 150),
      i("Lemon Tea", 150),
      i("Lemon Water", 100),
      i("Assorted Herbs", 250, "A herbal infusion."),
    ]), g("Dawa", [
      i("Dawa", 300, "Choose Classic, Masala, Mint or Turmeric dawa."),
    ])],
  },
  {
    id: "cold", label: "Iced & Cold", short: "Cold", tone: "green", hero: P.mojitos,
    blurb: "Iced coffees, mojitos over crushed ice, thick shakes, smoothies and fresh juice.",
    groups: [g("Iced coffee & tea", [
      i("Iced Cappuccino", 400, undefined, { tags: ["iced"] }),
      i("Iced Vanilla Latte", 450, undefined, { tags: ["iced"] }),
      i("Iced Mocha", 400, undefined, { tags: ["iced"] }),
      i("Iced Caramel Latte", 450, undefined, { tags: ["iced"] }),
      i("Iced Americano", 400, undefined, { tags: ["iced"] }),
      i("Iced Herbal Tea", 350, undefined, { tags: ["iced"] }),
      i("Iced Passion Tea", 380, undefined, { tags: ["iced"] }),
    ]), g("Mocktails", [
      i("Mojito", 350, "Kiwi, strawberry, passion or blueberry, with mint, lime and crushed ice.", { photo: P.mojitos, tags: ["iced"] }),
      i("Pina Colada", 450, "Blueberry, pina, passion or strawberry.", { tags: ["iced"] }),
      i("Lemonade", 300, "Ocean blue, passion, strawberry, kiwi or blueberry.", { tags: ["iced"] }),
    ]), g("Milkshakes", [
      i("Vanilla Shake", 500), i("Strawberry Shake", 500), i("Chocolate Shake", 500),
      i("Blueberry Shake", 550), i("Oreo Shake", 550), i("Mocha Shake", 550), i("Tropical Shake", 550),
    ]), g("Smoothies", [
      i("Mixed Berries & Banana", 450), i("Mango, Strawberry & Pineapple", 450), i("Blueberry Chia Seeds", 450),
      i("Coconut, Mango, Banana & Strawberry", 450), i("Frozen Berries", 450), i("Tropical Smoothie", 450), i("Strawberry Smoothie", 450),
    ]), g("Fresh juice", [
      i("Mango Juice", 300), i("Tamarind Juice", 300), i("Pineapple Juice", 300), i("Pineapple Mint Juice", 350),
      i("Passion Juice", 300), i("Cocktail Juice", 350),
    ]), g("Soda & water", [
      i("Pet Soda 350ml", 100), i("Soda 300ml", 100), i("Soda 500ml", 150), i("Soda 1 litre", 220),
      i("Still Water 500ml", 100), i("Still Water 1 litre", 200), i("Sparkling Water 1 litre", 250),
    ]), g("Add on", [
      i("Milk (glass)", 200), i("Add Milk", 50), i("Honey", 50), i("Any Syrup", 50),
    ])],
  },
  {
    id: "breakfast", label: "Breakfast", short: "Breakfast", tone: "orange", hero: P.opalBreakfast,
    blurb: "The Opal Breakfast, fluffy pancakes, homemade crepes, omelettes, burritos and a proper Rolex.",
    groups: [g("Signature breakfast", [
      i("Opal Breakfast", 900, "2 eggs, sausages, home fries, baked beans, toast and African tea.", { photo: P.opalBreakfast }),
      i("Opal Breakfast Combo", 1150, "2 eggs, sausages, parsley wedges or home fries, fruits, pancake and a single hot beverage.", { photo: P.opalCombo }),
    ]), g("Pancakes", [
      i("Single Fluffy Pancake", 250, "One warm, fluffy pancake.", { photo: P.pancake }),
      i("Fluffy Pancake Stack", 500, "Three fluffy pancakes with chocolate sauce, honey and icing sugar.", { photo: P.pancakeStack }),
      i("Fluffy Pancake Combo", 800, "Three fluffy pancakes, 2 sausages, fruits and a single hot beverage."),
    ]), g("Crepes", [
      i("Homemade Crepes", 250, "Three freshly made crepes.", { photo: P.crepes }),
      i("Homemade Crepes Combo", 750, "Three crepes, 2 sausages, fruits and a single hot beverage."),
    ]), g("Eggs", [
      i("2 Eggs (Your Way)", 200),
      i("2 Eggs + Toast", 250),
      i("2 Eggs + Home Fries", 300),
      i("2 Eggs + Home Fries + Toast", 350),
      i("2 Eggs + 2 Sausages + Toast", 500),
    ]), g("Omelettes", [
      i("Plain Omelette", 500, "Three-egg omelette."),
      i("Spanish Omelette", 600, "Three-egg omelette with peppers and onions.", { tags: ["veg"] }),
      i("Sausage & Cheese Omelette", 750, "Omelette with sausage and melted cheese."),
      i("Mushroom, Basil & Cheddar Omelette", 750, "Omelette with mushroom, basil and cheese.", { tags: ["veg"] }),
    ], "Served with toast and home fries"), g("Breakfast sandwich", [
      i("Egg & Cheese Sandwich", 450, "Egg and melted cheese in white or brown bread, or a croissant.", { tags: ["veg"] }),
      i("Egg, Sausage & Cheese Sandwich", 550, "Egg, sausage and melted cheese in white or brown bread, or a croissant."),
      i("Egg & Avocado Sandwich", 400, "Egg, avocado, lettuce and tomato in white or brown bread.", { tags: ["veg"] }),
    ]), g("Breakfast burrito", [
      i("Egg & Cheese Burrito", 400, "Scrambled eggs and cheese wrapped in a tortilla.", { photo: P.burrito, tags: ["veg"] }),
      i("Egg, Sausage & Cheese Burrito", 550, "Scrambled eggs, sausage and cheese wrapped in a tortilla."),
      i("Egg, Avocado & Cheese Burrito", 450, "Scrambled eggs, avocado and cheese wrapped in a tortilla.", { tags: ["veg"] }),
    ], "Served with home fries"), g("Local favourite", [
      i("Rolex", 250, "Eggs sautéed with onions and peppers, rolled in chapati.", { photo: P.rolex }),
      i("Rolex Combo", 500, "Rolex served with home fries and African tea."),
    ]), g("Porridge", [
      i("Oatmeal Porridge", 250),
      i("Homemade Porridge (Wimbi)", 150),
      i("Homemade Porridge", 200, "Millet, sorghum, cassava, soya and groundnuts. With milk +50."),
    ]), g("Fruits", [
      i("Fruit Salad", 500, undefined, { tags: ["veg"] }),
      i("Fruit Salad with Yoghurt, Honey & Nuts", 600, undefined, { tags: ["veg"] }),
      i("Fruit Salad with Ice Cream, Honey & Nuts", 650, undefined, { tags: ["veg"] }),
    ]), g("Sides & extras", [
      i("One Egg", 90), i("Toast (2 slices)", 50), i("Sausage (2 pieces)", 300), i("Avocado Slices", 100),
      i("Fruits (cup)", 150), i("Chapati (1 piece)", 50), i("Side Chips (small)", 150), i("Side Home Fries", 150),
    ])],
  },
  {
    id: "mains", label: "Main Course", short: "Mains", tone: "green", hero: P.beefStew,
    blurb: "Stews, steaks, stroganoff, roast chicken, fish and biryani, cooked properly.",
    note: "Mains are served with your choice of starch (rice, ugali, chapati, naan, fries, wedges or mashed potatoes) and a side (spinach, cabbage, coleslaw, salsa or guacamole).",
    groups: [g("Beef", [
      i("Beef Stew", 900, "Saucy beef cubes with garden peas and carrots.", { photo: P.beefStew }),
      i("Beef Stroganoff", 1050, "Beef strips in a creamy mushroom sauce."),
      i("Grilled Sirloin Steak", 1000, "Tender sirloin steak.", { photo: P.sirloin }),
      i("Sirloin Steak with Mushroom Sauce", 1200, "Grilled steak with creamy mushroom sauce."),
      i("Sirloin Steak with Pepper Sauce", 1100, "Grilled steak with creamy pepper sauce.", { tags: ["spicy"] }),
    ]), g("Chicken", [
      i("Chicken Stew", 850, "Tender chicken cubes with garden peas and carrots.", { photo: P.chickenStew }),
      i("Butter Chicken", 1100, "Rich Indian-style curry chicken."),
      i("Chicken Stroganoff", 1000, "Chicken strips in creamy mushroom sauce."),
      i("Grilled Chicken Breast", 1000, "Boneless chicken breast.", { photo: P.grilledBreast }),
      i("Mushroom Chicken Breast", 1200, "Grilled chicken breast with mushroom sauce.", { photo: P.mushroomBreast }),
      i("Lemon Basil Chicken Breast", 1150, "Grilled chicken breast with lemon basil sauce."),
    ]), g("Stir-fry", [
      i("Beef Stir-Fry", 950, "Beef strips sautéed with vegetables.", { photo: P.stirFry }),
      i("Chicken Stir-Fry", 900, "Chicken strips sautéed with vegetables."),
    ]), g("Roast chicken", [
      i("¼ Roast Chicken", 600, "Herb-seasoned roast chicken.", { photo: P.roastChicken }),
      i("½ Roast Chicken", 1100, "Herb-seasoned roast chicken."),
    ]), g("Fish", [
      i("Whole Boiled Fish", 600, "Fresh whole fish, lightly seasoned."),
      i("Whole Dry Fry Fish", 600, "Crispy whole fried fish."),
      i("Whole Wet Fry Fish", 720, "Served in coconut or red sauce."),
      i("Grilled Fish Fillet", 1100, "Fresh grilled fish fillet."),
      i("Breaded Fish Fillet", 1200, "Golden breaded fish fillet."),
      i("Swahili Fish Curry", 1000, "Fish simmered in Swahili-style curry.", { tags: ["spicy"] }),
    ]), g("Goat meat (mbuzi)", [
      i("Arosto Fried", 1000, "Roasted goat meat with a warm, flavourful broth and a choice of accompaniment."),
    ]), g("Biryani", [
      v("Chicken Biryani", [["¼", 650], ["½", 1100]], "Aromatic biryani with our signature biryani sauce.", { photo: P.biryani }),
    ]), g("Rice", [
      i("Special Pilau", 450, "With sauce and salsa.", { photo: P.pilau }),
      i("Coconut Rice", 250, undefined, { tags: ["veg"] }),
      i("Steamed Rice", 200, undefined, { tags: ["veg"] }),
      i("Veg Rice", 220, undefined, { tags: ["veg"] }),
    ]), g("Vegetable", [
      i("Vegetable Curry", 800, "Mixed vegetables cooked in curry sauce.", { tags: ["veg"] }),
    ]), g("Soups", [
      i("Beef & Mushroom Soup", 500, "Tender beef and mushrooms with garlic bread."),
      i("Creamy Chicken & Veg Soup", 500, "Creamy chicken soup with garlic bread."),
      i("Spicy Veg Soup", 500, undefined, { tags: ["veg", "spicy"] }),
    ])],
  },
  {
    id: "grill", label: "Burgers, Wraps & Sandwiches", short: "Burgers", tone: "mocha", hero: P.wrapStrip,
    blurb: "Flame-grilled burgers, toasted sandwiches and loaded wraps.",
    groups: [g("Beef burgers", [
      i("Beef Burger", 600), i("Cheese Burger", 700), i("BBQ Cheese Burger", 780),
      i("Double Smash Burger", 1200, undefined), i("Mushroom & Cheese Burger", 950),
      i("Hawaiian Burger", 800), i("Texas Burger (with egg)", 900),
    ], "Juicy, flame-grilled patties, served with fries, wedges, fruits or steamed vegetables"),
    g("Chicken burgers", [
      i("Chicken Burger", 600), i("Chicken Cheese Burger", 700), i("Crispy Chicken Burger", 800),
      i("BBQ Chicken Burger", 750), i("Mushroom Chicken Burger", 850),
    ]), g("Veg burgers", [
      i("Veg Burger", 500, undefined, { tags: ["veg"] }), i("Veg Cheese Burger", 600, undefined, { tags: ["veg"] }),
    ]), g("Wraps", [
      i("Chicken Shawarma", 700),
      i("Crispy Chicken Strip Wrap", 680, undefined, { photo: P.wrapStrip }),
      i("Chicken Teriyaki Wrap", 700, undefined, { photo: P.wrapTeriyaki }),
      i("Chicken Fajita Wrap", 700), i("Beef Fajita Wrap", 750), i("Teriyaki Beef Wrap", 750),
    ], "Served with fries, wedges or fruits and a pet soda"),
    g("Sandwiches", [
      i("Chicken & Cheese Sandwich", 700), i("BBQ Chicken Sandwich", 700), i("Teriyaki Chicken Sandwich", 700),
      i("BBQ Beef Sandwich", 700), i("Teriyaki Beef Sandwich", 700),
      i("Avo, Cheese & Tomato Sandwich", 400, undefined, { tags: ["veg"] }), i("Grilled Veg Sandwich", 400, undefined, { tags: ["veg"] }),
    ], "Fresh toasted sandwiches, served with fries, wedges, fruits or steamed veg and a pet soda")],
  },
  {
    id: "pizza", label: "Pizza", short: "Pizza", tone: "orange", hero: P.pizza, sizes: ["Medium", "Large"],
    blurb: "A perfectly baked crust with rich sauce, melted cheese and generous toppings.",
    groups: [g("Signature pizza", [
      v("Chicken & Mushroom", ml(900, 1150), undefined, { photo: P.pizza }),
      v("Opal Supreme", ml(950, 1200), "Chicken, beef vienna, pineapple, diced onions and peppers.", { photo: P.pizzaSupreme }),
    ]), g("Classic pizza", [
      v("BBQ Chicken", ml(800, 1050)),
      v("Peri Peri Chicken", ml(800, 1050), undefined, { tags: ["spicy"] }),
      v("Chicken Tikka", ml(800, 1050)),
      v("BBQ Steak", ml(900, 1150)),
      v("Sausage & Pineapple", ml(800, 1100)),
      v("Margherita", ml(700, 900), undefined, { tags: ["veg"] }),
      v("Spicy Veg", ml(750, 950), undefined, { tags: ["veg", "spicy"] }),
    ]), g("Extra toppings", [
      i("Cheese", 100), i("Chicken", 150), i("Beef", 180), i("Beef Vienna", 150), i("Sausage", 300), i("Onions", 50),
      i("Bell Peppers", 100), i("Tomatoes", 50), i("Mushrooms", 100), i("Pineapple", 100), i("Basil", 70),
    ])],
  },
  {
    id: "chicken-chips", label: "Wings, Chicken & Chips", short: "Wings", tone: "green", hero: P.wings,
    blurb: "Wings by the half-dozen, crispy fried chicken, loaded fries and every kind of chip.",
    groups: [g("Wings", [
      v("BBQ Wings", pcs(700, 1100), undefined, { photo: P.wings }),
      v("Spicy BBQ Wings", pcs(700, 1100), undefined, { tags: ["spicy"] }),
      v("Peri Peri Wings", pcs(700, 1100), undefined, { tags: ["spicy"] }),
    ], "Served with fries or wedges and coleslaw"),
    g("Crispy fried chicken", [
      i("2 Piece Chicken", 600, undefined, { photo: P.friedChicken }),
      i("4 Piece Chicken", 1000),
      i("6 Piece Chicken", 1500, "Comes with a 1 litre soda.", { tags: ["shareable"] }),
    ], "Served with fries or potato wedges and a pet soda"),
    g("Loaded fries", [
      i("Chicken Loaded Fries", 850, "Fries topped with chicken, cheese, salsa and sauce.", { photo: P.loadedFries }),
      i("Beef Loaded Fries", 900, "Fries topped with beef, cheese, salsa and sauce."),
    ]), g("Chips & sausage", [
      i("Regular Chips", 300, "Spicy or plain.", { photo: P.chips }),
      i("Potato Wedges", 300, "Spicy or plain."),
      i("Parsley Wedges", 350, undefined, { photo: P.parsleyWedges }),
      i("Home Fries", 350, undefined, { photo: P.homeFries }),
      i("Home Fries Heaven", 450),
      i("Mushroom Chips", 400),
      i("Chips & Sausage", 500, undefined, { photo: P.chipsSausage }),
      i("Chips Masala", 450, undefined, { photo: P.chipsMasala, tags: ["spicy"] }),
      i("Chips Masala & Sausage", 600, undefined, { photo: P.chipsMasalaSausage, tags: ["spicy"] }),
    ]), g("Bites", [
      i("Sausage (2 pcs)", 300, undefined, { photo: P.sausages }),
      i("Beef Samosa (2 pcs)", 250),
      i("Chicken Samosa (2 pcs)", 250),
      i("Veg Dumplings", 250, undefined, { tags: ["veg"] }),
    ])],
  },
  {
    id: "platters", label: "Family Platters", short: "Platters", tone: "orange", hero: P.platter,
    blurb: "Big trays for sharing, built for two to four people.",
    groups: [g("Platters", [
      i("Platter 1 (2 people)", 2800, "Shawarma, medium pizza, 12 pc wings, chips, coleslaw and a 1 litre soda.", { tags: ["shareable"] }),
      i("Platter 2 (2–3 people)", 3000, "3 piece chicken, medium pizza, classic burger, chips, coleslaw and a 1 litre soda.", { tags: ["shareable"] }),
      i("Platter 3 (3–4 people)", 3800, "Biryani rice, pilau, chips, sausage, ½ chicken, arosto, chapati, fruit salad, coleslaw, salsa and a 1 litre soda.", { photo: P.platter3, tags: ["shareable"] }),
    ])],
  },
  {
    id: "kids", label: "Kids Menu", short: "Kids", tone: "mocha", hero: P.pancake,
    blurb: "Little plates for little ones, most with kiddy fries.",
    groups: [g("Kids", [
      i("Kiddy Pancake Combo", 350, "Mini pancakes with sausage and fruits.", { tags: ["kids"] }),
      i("Chicken Nuggets", 400, "Crispy nuggets with kiddy fries.", { tags: ["kids"] }),
      i("Crunchy Chicken Wings", 420, "Three crunchy wings with kiddy fries.", { tags: ["kids"] }),
      i("Kiddy Fish Fingers", 500, "Fish fingers with kiddy fries.", { tags: ["kids"] }),
      i("Hot Dog", 350, "With BBQ onions, kiddy fries and a pet soda.", { tags: ["kids"] }),
      i("Cheesy Sandwich", 300, "Cheese and tomato sandwich with kiddy fries.", { tags: ["kids", "veg"] }),
      i("Kids Chips & Sausage", 500, "Crispy fries with sausage.", { tags: ["kids"] }),
    ])],
  },
  {
    id: "bakery", label: "Pastries & Cakes", short: "Cakes", tone: "green", hero: P.muffin,
    blurb: "Flaky croissants, hand-crimped pies, muffins and a slice of something sweet.",
    groups: [g("Croissants", [
      i("Plain Croissant", 200, undefined, { photo: P.croissant }),
      i("Chocolate Croissant", 200),
    ]), g("Pies", [
      i("Steak Pie", 250, undefined, { photo: P.steakPie }),
      i("Chicken Pie", 250, undefined, { photo: P.chickenPie }),
    ]), g("Muffins & rolls", [
      i("Muffin", 180, "Vanilla, blueberry or choc chip.", { photo: P.muffin }),
      i("Cinnamon Roll", 250),
      i("Queen Cake", 70),
    ]), g("Cakes", [
      i("Oreo Cake", 300),
      i("Caramel Cake", 230, undefined, { photo: P.caramelCake }),
      i("Passion Cake", 230, undefined, { photo: P.passionCake }),
      i("Any Other Cake", 230, "Ask what's in the cake fridge today, including black forest.", { photo: P.blackForest }),
    ])],
  },
  {
    id: "sides", label: "Sides & Sauces", short: "Sides", tone: "mocha", hero: P.homeFries,
    blurb: "Accompaniments, sauces and add-ons to build the plate you want.",
    groups: [g("Accompaniments", [
      i("Chapati", 100), i("Spinach", 100), i("Creamy Spinach", 150), i("Ugali", 100), i("Mashed Potato", 150),
      i("Steamed Cabbage", 100), i("Naan Bread", 100), v("Steamed Vegetables", [["Half", 120], ["Full", 200]]),
    ]), g("Sauces & add-ons", [
      i("Avocado Slices", 100), i("Salsa", 100), i("Guacamole", 100), i("Coleslaw", 100),
      i("Mushroom Sauce", 150), i("Mayonnaise", 50), i("Extra Masala Sauce", 100),
    ])],
  },
];

/**
 * ── Signature dishes (management-selected) ──────────────────────────────────
 *  These carry the "Opal signature" badge and appear in the Signature section.
 *  Starting point: the dishes Opal's printed menu itself lists under "Signature"
 *  (Signature Breakfast, Signature Pizza). Management can add or remove ids.
 *  Never use this list for "bestsellers" without real sales data.
 */
export const signatureIds: string[] = ["opal-breakfast", "opal-breakfast-combo", "chicken-and-mushroom", "opal-supreme"];

/* ── Build ids ─────────────────────────────────────────────────────────── */
const slug = (s: string) => s.toLowerCase().replace(/[¼]/g, "quarter").replace(/[½]/g, "half").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const used = new Set<string>();
export const sections: MenuSection[] = draft.map((s) => ({
  ...s,
  groups: s.groups.map((grp) => ({
    ...grp,
    items: grp.items.map((d) => {
      let id = slug(d.name);
      if (used.has(id)) id = `${s.id}-${id}`;
      used.add(id);
      const tags = signatureIds.includes(id) ? [...(d.tags ?? []), "signature" as Tag] : d.tags;
      return { ...d, id, tags, section: s.id, group: grp.title };
    }),
  })),
}));

export const menu: MenuItem[] = sections.flatMap((s) => s.groups.flatMap((grp) => grp.items));
export const signatures: MenuItem[] = signatureIds.map((id) => menu.find((x) => x.id === id)).filter((x): x is MenuItem => Boolean(x));
export const menuById = Object.fromEntries(menu.map((x) => [x.id, x])) as Record<string, MenuItem>;
export const maxPrice = Math.max(...menu.map((x) => Math.max(x.price, ...(x.variants ?? []).map((v) => v.price))));

/** Old links (e.g. /menu#item-cafe-latte) keep working. */
export const legacyIds: Record<string, string> = {
  "cafe-latte": "caffe-latte", "latte-croissant": "caffe-latte", "berry-mojito": "mojito", "classic-mojito": "mojito",
  "blue-mojito": "mojito", "strawberry-mojito": "mojito",
};

/** Kept for other pages that link into menu chapters. */
export const categories = sections.map((s) => ({ id: s.id, label: s.label, blurb: s.blurb }));

export function formatPrice(price: number | null | undefined) {
  if (price == null) return null;
  return `KES ${price.toLocaleString("en-KE")}`;
}
