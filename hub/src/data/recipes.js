// SEED_RECIPES — the starting recipe box for the Solanyk House hub.
// Concatenated into hub/dist/hub.html by build.js. No imports, no exports.
//
// Every recipe here is a real one from the site in its sourceUrl, looked up
// on 2026-12-14 so the family can cook from the app instead of Pinterest.
// Ingredient lines (amounts and all) are copied as the page gives them;
// every `steps` array is written in our own words. "Open the original" in
// the recipe sheet goes back to the source, and the credit stays on it.
//
// Ingredient fields: qty and item are what the recipe says; shop is the
// short name that goes on the grocery list; group is a heading inside the
// recipe (sauce, buns, dough); pantry means it's kept on hand and skipped on
// the list; store is the family's usual shop for it. null means the page
// didn't say.

const SEED_AT = "2026-09-02T12:00:00.000Z";
const SOURCED_AT = "2026-12-14";

const SEED_RECIPES = [
  {
    "id": "cashew-chicken",
    "name": "Cashew chicken",
    "emoji": "🍗",
    "source": "Tasty",
    "site": "Tasty",
    "sourceUrl": "https://tasty.co/recipe/cashew-chicken-stir-fry",
    "time": null,
    "prep": null,
    "cook": null,
    "servings": "4",
    "tags": [
      "weeknight",
      "kid-friendly",
      "one-pan"
    ],
    "ingredients": [
      {
        "group": "Sauce",
        "qty": "6 tablespoons",
        "item": "Soy sauce",
        "shop": "Soy sauce",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "1 tablespoon",
        "item": "Hoisin sauce",
        "shop": "Hoisin sauce",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "1 tablespoon",
        "item": "Rice vinegar",
        "shop": "Rice vinegar",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "2 tablespoons",
        "item": "Honey",
        "shop": "Honey",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "1 teaspoon",
        "item": "Sesame oil",
        "shop": "Sesame oil",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "1/2 tablespoon",
        "item": "Minced ginger",
        "shop": "Ginger",
        "store": "Aldi"
      },
      {
        "group": "Sauce",
        "qty": "2 cloves",
        "item": "Garlic, minced",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "3/4 lb (340 g)",
        "item": "Chicken breast, cut into 1-inch pieces",
        "shop": "Chicken breast",
        "store": "Meijer"
      },
      {
        "qty": "to taste",
        "item": "Salt and pepper",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1 tablespoon",
        "item": "Cornstarch",
        "shop": "Cornstarch",
        "pantry": true
      },
      {
        "qty": "1 tablespoon",
        "item": "Sesame oil",
        "shop": "Sesame oil",
        "pantry": true
      },
      {
        "qty": "4 cups (600 g)",
        "item": "Broccoli florets",
        "shop": "Broccoli florets",
        "store": "Aldi"
      },
      {
        "qty": "1",
        "item": "Red bell pepper, cut into 1-inch pieces",
        "shop": "Red bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "3/4 cup (95 g)",
        "item": "Raw cashews",
        "shop": "Raw cashews",
        "store": "Meijer"
      },
      {
        "qty": "1/2 cup (120 mL)",
        "item": "Water",
        "shop": "Water",
        "pantry": true
      },
      {
        "qty": "to serve",
        "item": "Brown rice",
        "shop": "Brown rice",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Stir the soy sauce, hoisin, rice vinegar, honey, sesame oil, ginger and garlic together in a bowl; set the sauce aside.",
      "Toss the chicken pieces with salt, pepper and the cornstarch.",
      "Heat the sesame oil in a large skillet over medium-high heat.",
      "Cook the chicken 5-6 minutes, until it starts to brown, then move it to a bowl.",
      "Add the broccoli and bell pepper to the pan and stir-fry 2-3 minutes.",
      "Return the chicken, add the cashews and the sauce, and stir until the sauce thickens.",
      "Take off the heat and serve over brown rice."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "bbq-chicken",
    "name": "BBQ chicken",
    "emoji": "🍗",
    "source": "Natasha Kravchuk / Natasha's Kitchen",
    "site": "Natasha's Kitchen",
    "sourceUrl": "https://natashaskitchen.com/baked-bbq-chicken-thighs/",
    "time": "45 min",
    "prep": "10 min",
    "cook": "35 min",
    "servings": "4-6",
    "tags": [
      "weeknight",
      "kid-friendly",
      "grill",
      "summer"
    ],
    "ingredients": [
      {
        "qty": "2 to 2 1/2 lb",
        "item": "Boneless, skinless chicken thighs, trimmed of excess fat",
        "shop": "Boneless skinless chicken thighs",
        "store": "Meijer"
      },
      {
        "qty": "1 Tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Fine sea salt",
        "shop": "Fine sea salt",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Freshly ground black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Onion powder",
        "shop": "Onion powder",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Garlic powder",
        "shop": "Garlic powder",
        "pantry": true
      },
      {
        "qty": "1/2 cup",
        "item": "BBQ sauce",
        "shop": "BBQ sauce",
        "pantry": true
      }
    ],
    "steps": [
      "Heat the oven to 400°F with a rack in the middle; line a rimmed baking sheet with foil or parchment (trim parchment so it doesn't hang over).",
      "In a bowl or zip-top bag, coat the chicken with the olive oil, salt, pepper, onion powder and garlic powder.",
      "Stir in half the BBQ sauce (1/4 cup) to coat.",
      "Lay the thighs smooth side down on the sheet and bake 20 minutes.",
      "Flip, brush with the rest of the sauce, and bake 10 minutes more, until at least 165°F inside.",
      "Broil 3-5 minutes to set the sauce, watching so it doesn't burn.",
      "Rest at least 5 minutes; serve with extra sauce if you like."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "spaghetti",
    "name": "Spaghetti",
    "emoji": "🍝",
    "source": "Natasha Kravchuk / Natasha's Kitchen",
    "site": "Natasha's Kitchen",
    "sourceUrl": "https://natashaskitchen.com/spaghetti-meat-sauce-recipe/",
    "time": "55 min",
    "prep": "10 min",
    "cook": "45 min",
    "servings": "8",
    "tags": [
      "weeknight",
      "kid-friendly",
      "pasta",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1 tablespoon",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 pound",
        "item": "Ground beef (80/20 recommended, or equal parts beef and Italian sausage)",
        "shop": "Ground beef",
        "store": "Meijer"
      },
      {
        "qty": "1 teaspoon",
        "item": "Fine sea salt, plus more to taste",
        "shop": "Fine sea salt",
        "pantry": true
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Black pepper, freshly ground",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1",
        "item": "Medium yellow onion, finely diced",
        "shop": "Yellow onion"
      },
      {
        "qty": "4",
        "item": "Garlic cloves, minced",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "qty": "1 tablespoon",
        "item": "Tomato paste",
        "shop": "Tomato paste"
      },
      {
        "qty": "1 teaspoon",
        "item": "Dried oregano",
        "shop": "Dried oregano",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Dried basil",
        "shop": "Dried basil",
        "pantry": true
      },
      {
        "qty": "1 (28 oz) can",
        "item": "Crushed tomatoes",
        "shop": "Crushed tomatoes"
      },
      {
        "qty": "1 (15 oz) can",
        "item": "Tomato sauce",
        "shop": "Tomato sauce",
        "store": "Meijer"
      },
      {
        "qty": "1 teaspoon",
        "item": "Sugar",
        "shop": "Sugar",
        "pantry": true
      },
      {
        "qty": "optional, for garnish",
        "item": "Grated Parmesan and chopped parsley or basil",
        "shop": "Parmesan",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Heat the oil in a Dutch oven or deep skillet over medium-high heat.",
      "Add the beef, break it up, season with the salt and pepper, and cook about 5 minutes until no pink remains; spoon off fat if you like.",
      "Add the onion and cook over medium heat 4-5 minutes until soft.",
      "Stir in the garlic for 30 seconds, then the tomato paste for 1 minute.",
      "Add the oregano, basil, crushed tomatoes, tomato sauce and sugar; bring to a boil, stirring.",
      "Turn to low, partly cover, and simmer 25-30 minutes, stirring now and then, until thick; season to taste.",
      "Cook the spaghetti in salted water until al dente.",
      "Serve the sauce over the spaghetti with Parmesan and herbs."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "burgers",
    "name": "Burgers (homemade buns)",
    "emoji": "🍔",
    "source": "King Arthur Baking (buns)",
    "site": "King Arthur Baking",
    "sourceUrl": "https://www.kingarthurbaking.com/recipes/beautiful-burger-buns-recipe",
    "source2": "Holly Nilsson / Spend With Pennies (burgers)",
    "sourceUrl2": "https://www.spendwithpennies.com/classic-hamburger-recipe/",
    "time": "2 hr 40 min",
    "prep": null,
    "cook": null,
    "servings": "8 buns; 4 burgers",
    "tags": [
      "weeknight",
      "kid-friendly",
      "grill",
      "summer",
      "make-ahead"
    ],
    "ingredients": [
      {
        "group": "Buns",
        "qty": "3 1/2 cups (420g)",
        "item": "Unbleached all-purpose flour",
        "shop": "Unbleached all-purpose flour",
        "pantry": true
      },
      {
        "group": "Buns",
        "qty": "3/4 cup plus 2 tablespoons (198g)",
        "item": "Water, lukewarm",
        "shop": "Water",
        "pantry": true
      },
      {
        "group": "Buns",
        "qty": "2 tablespoons (28g)",
        "item": "Butter, at room temperature",
        "shop": "Butter"
      },
      {
        "group": "Buns",
        "qty": "1 large",
        "item": "Egg",
        "shop": "Egg"
      },
      {
        "group": "Buns",
        "qty": "1/4 cup (50g)",
        "item": "Granulated sugar",
        "shop": "Granulated sugar",
        "pantry": true
      },
      {
        "group": "Buns",
        "qty": "1 1/4 teaspoons",
        "item": "Table salt",
        "shop": "Table salt",
        "pantry": true
      },
      {
        "group": "Buns",
        "qty": "1 tablespoon (9g)",
        "item": "Instant yeast",
        "shop": "Instant yeast",
        "pantry": true
      },
      {
        "group": "Buns glaze",
        "qty": "3 tablespoons (43g)",
        "item": "Butter, melted; divided",
        "shop": "Butter"
      },
      {
        "group": "Buns, optional topping",
        "qty": "1 large",
        "item": "Egg white, whisked with 2 tablespoons cold water",
        "shop": "Egg white"
      },
      {
        "group": "Buns, optional topping",
        "qty": "to sprinkle",
        "item": "Sesame seeds",
        "shop": "Sesame seeds"
      },
      {
        "group": "Burgers",
        "qty": "1 pound",
        "item": "Ground beef, 80/20 or lean",
        "shop": "Ground beef",
        "store": "Meijer"
      },
      {
        "group": "Burgers",
        "qty": "1 tablespoon",
        "item": "Grated onion",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "group": "Burgers",
        "qty": "3 dashes",
        "item": "Worcestershire sauce",
        "shop": "Worcestershire sauce",
        "pantry": true
      },
      {
        "group": "Burgers",
        "qty": "to taste",
        "item": "Salt and black pepper, or burger seasoning",
        "shop": "Salt and black pepper",
        "pantry": true
      }
    ],
    "steps": [
      "Buns: mix and knead the flour, water, butter, egg, sugar, salt and yeast until soft and smooth.",
      "Cover and let rise until nearly doubled, 1-2 hours.",
      "Deflate, cut into 8 pieces (about 100g each), roll into balls and flatten each to about 3 inches wide.",
      "Set on a greased or parchment-lined sheet, cover, and let rise about 1 hour until puffy; preheat the oven to 375°F near the end.",
      "Brush with half the melted butter (or egg white and seeds), bake 15-18 minutes until golden, then brush with the rest of the butter and cool on a rack.",
      "Burgers: mix the beef, grated onion and Worcestershire just until combined.",
      "Shape 4 patties about 3/4 inch thick, press a 1/2-inch dimple in each center, and chill at least 20 minutes.",
      "Heat the grill to medium, season the patties with salt and pepper, and grill 4-6 minutes per side to 160°F (or sear 5-6 minutes per side in an oiled cast-iron pan over medium-high).",
      "Rest 5 minutes and serve on the split buns."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "ramen",
    "name": "Ramen",
    "emoji": "🍜",
    "source": "Marcie / Flavor the Moments",
    "site": "Flavor the Moments",
    "sourceUrl": "https://flavorthemoments.com/ground-pork-ramen/",
    "time": "25 min",
    "prep": "10 min",
    "cook": "15 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "soup",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "2 tablespoons",
        "item": "Sesame oil, divided",
        "shop": "Sesame oil",
        "pantry": true
      },
      {
        "qty": "1 lb.",
        "item": "Ground pork (ground chicken or turkey can be substituted)",
        "shop": "Ground pork",
        "store": "Meijer"
      },
      {
        "qty": "8 ounces",
        "item": "Sliced shiitake mushrooms (cremini can be substituted)",
        "shop": "Shiitake mushrooms",
        "store": "Aldi"
      },
      {
        "qty": "1 large",
        "item": "Carrot, chopped or cut into thick matchsticks",
        "shop": "Carrot"
      },
      {
        "qty": "2 heads",
        "item": "Bok choy, halved and sliced; dark green tops reserved",
        "shop": "Bok choy"
      },
      {
        "qty": "3",
        "item": "Green onions, thinly sliced on the bias; dark green parts reserved",
        "shop": "Green onions",
        "store": "Aldi"
      },
      {
        "qty": "3 cloves",
        "item": "Garlic, minced",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "1 tablespoon",
        "item": "Freshly grated ginger",
        "shop": "Ginger"
      },
      {
        "qty": "1/4 teaspoon",
        "item": "Red pepper flakes",
        "shop": "Red pepper flakes",
        "pantry": true
      },
      {
        "qty": "4 cups",
        "item": "Low-sodium chicken stock",
        "shop": "Low-sodium chicken stock",
        "pantry": true
      },
      {
        "qty": "3 tablespoons",
        "item": "Coconut aminos (or tamari or low-sodium soy sauce)",
        "shop": "Coconut aminos"
      },
      {
        "qty": "8 ounces",
        "item": "Dry ramen noodles, seasoning packet discarded",
        "shop": "Ramen noodles",
        "store": "Meijer"
      },
      {
        "qty": "2 tablespoons",
        "item": "Rice wine vinegar (or mirin)",
        "shop": "Rice wine vinegar",
        "pantry": true
      },
      {
        "qty": "optional",
        "item": "Soft-boiled eggs, for topping",
        "shop": "Soft-boiled eggs",
        "store": "Meijer"
      },
      {
        "qty": "optional",
        "item": "Black sesame seeds, for topping",
        "shop": "Black sesame seeds"
      }
    ],
    "steps": [
      "Heat 1 Tbsp sesame oil in a large pot over medium heat; add the pork, break it up and cook about 3 minutes.",
      "Add the other 1 Tbsp oil, the mushrooms, carrot, and the white/light green parts of the bok choy and green onions; cook 5-6 minutes until the mushrooms brown.",
      "Stir in the garlic, ginger and pepper flakes for 30 seconds.",
      "Pour in the stock and coconut aminos (or soy sauce) and bring to a boil.",
      "Add the noodles and cook per the package, about 4 minutes.",
      "Take off the heat and stir in the vinegar and the reserved bok choy greens until wilted; season to taste.",
      "Serve topped with soft-boiled eggs, sesame seeds and the reserved green onion."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "sausage-pasta",
    "name": "Sausage pasta",
    "emoji": "🍝",
    "source": "Natasha Bull / Salt & Lavender",
    "site": "Salt & Lavender",
    "sourceUrl": "https://www.saltandlavender.com/creamy-sausage-and-peppers-pasta/",
    "time": "40 min",
    "prep": "10 min",
    "cook": "30 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "pasta",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "8 oz",
        "item": "Uncooked pasta (author used bucatini)",
        "shop": "Pasta",
        "store": "Meijer"
      },
      {
        "qty": "1 lb",
        "item": "Italian sausage (ground, or casings removed)",
        "shop": "Italian sausage",
        "store": "Meijer"
      },
      {
        "qty": "1 Tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1/2 medium",
        "item": "Onion, chopped",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "1 medium",
        "item": "Red bell pepper, chopped",
        "shop": "Red bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "1 medium",
        "item": "Yellow bell pepper, chopped",
        "shop": "Yellow bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "1 Tbsp",
        "item": "Butter",
        "shop": "Butter"
      },
      {
        "qty": "2-3 cloves",
        "item": "Garlic, minced",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "1 tsp",
        "item": "Flour",
        "shop": "Flour",
        "pantry": true
      },
      {
        "qty": "1 cup",
        "item": "Heavy or whipping cream",
        "shop": "Heavy cream",
        "store": "Meijer"
      },
      {
        "qty": "1/2 tsp",
        "item": "Dijon mustard",
        "shop": "Dijon mustard",
        "pantry": true
      },
      {
        "qty": "2 cups packed",
        "item": "Fresh baby spinach",
        "shop": "Fresh baby spinach"
      },
      {
        "qty": "to taste",
        "item": "Salt and pepper",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "optional",
        "item": "Freshly grated parmesan",
        "shop": "Parmesan",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Cook the pasta in a big pot of salted boiling water until al dente.",
      "Brown the sausage in a skillet over medium-high heat 8-10 minutes, breaking it up; move it to a paper-towel-lined plate.",
      "Add the olive oil and cook the onion and peppers 7-8 minutes until soft.",
      "Lower to medium, add the butter and garlic, then sprinkle in the flour and stir about 1 minute.",
      "Whisk in the cream and Dijon; it thickens fast, so move on quickly.",
      "Return the sausage and add the spinach.",
      "Add a couple of tablespoons of pasta water, then the drained pasta, and toss until the spinach wilts.",
      "Season with salt and pepper and serve with parmesan."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "pizza-night",
    "name": "Pizza night (homemade dough)",
    "emoji": "🍕",
    "source": "Sally McKenney / Sally's Baking Addiction",
    "site": "Sally's Baking Addiction",
    "sourceUrl": "https://sallysbakingaddiction.com/homemade-extra-cheese-pizza/",
    "time": "2 hr 30 min",
    "prep": "2 hr 15 min",
    "cook": "15 min",
    "servings": "2 12-inch pizzas",
    "tags": [
      "weeknight",
      "kid-friendly",
      "make-ahead",
      "comfort"
    ],
    "ingredients": [
      {
        "group": "Dough",
        "qty": "1 1/3 cups (320 ml)",
        "item": "Warm water, about 110°F",
        "shop": "Warm water",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "1 Tbsp (13 g)",
        "item": "Granulated sugar",
        "shop": "Granulated sugar",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "2 1/4 tsp (7 g), 1 packet",
        "item": "Instant yeast",
        "shop": "Instant yeast",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "3 1/2 to 4 cups (438-500 g)",
        "item": "Unbleached all-purpose flour, plus more as needed",
        "shop": "Unbleached all-purpose flour",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "2 Tbsp (30 ml)",
        "item": "Extra-virgin olive oil, plus more for greasing",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "1 tsp",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "group": "Dough",
        "qty": "for dusting",
        "item": "Cornmeal",
        "shop": "Cornmeal"
      },
      {
        "group": "Topping",
        "qty": "for brushing",
        "item": "Extra-virgin olive oil",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "group": "Topping",
        "qty": "2 cloves, optional",
        "item": "Garlic, minced",
        "shop": "Garlic"
      },
      {
        "group": "Topping",
        "qty": "1 cup (250 g)",
        "item": "Store-bought pizza sauce",
        "shop": "Store-bought pizza sauce",
        "store": "Meijer"
      },
      {
        "group": "Topping",
        "qty": "4 cups (1 lb / 454 g)",
        "item": "Shredded mozzarella",
        "shop": "Mozzarella",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Whisk the warm water, sugar and yeast in a mixer bowl and let sit 5 minutes.",
      "Add the flour, oil and salt and beat on medium 2 minutes until the dough pulls from the bowl.",
      "Knead 5 minutes by machine or hand, adding flour only a teaspoon at a time if sticky.",
      "Put in a greased bowl, cover, and let rise 60-90 minutes until doubled.",
      "Heat the oven to 475°F for at least 15-20 minutes; grease the pans and dust with cornmeal.",
      "Punch down, halve the dough, and shape each half into a 12-inch round about 1/2 inch thick with a rim (rest 5-10 minutes if it springs back).",
      "Let the rounds rest covered while you get the toppings ready.",
      "Dimple each crust, brush with oil, add garlic if using, then 1/2 cup sauce and 2 cups mozzarella (plus any extras).",
      "Bake 13-15 minutes until the crust is golden; slice and serve."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "tomato-butter-pasta",
    "name": "Tomato–butter pasta",
    "emoji": "🍝",
    "source": "Marcella Hazan / PBS Food",
    "site": "PBS Food",
    "sourceUrl": "https://www.pbs.org/food/recipes/marcella-hazans-tomato-sauce-with-onion-and-butter",
    "time": "1 hr",
    "prep": "15 min",
    "cook": "45 min",
    "servings": "6",
    "tags": [
      "pasta",
      "vegetarian",
      "fall",
      "winter",
      "spring"
    ],
    "ingredients": [
      {
        "qty": "2 lb fresh, or 2 cups canned",
        "item": "Ripe tomatoes, or canned imported Italian plum tomatoes, chopped, with their juice",
        "shop": "Canned whole plum tomatoes",
        "store": "Meijer"
      },
      {
        "qty": "5 tablespoons",
        "item": "Butter",
        "shop": "Butter"
      },
      {
        "qty": "1 medium",
        "item": "Onion, peeled and halved",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "to taste",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1 to 1 1/2 lb",
        "item": "Pasta",
        "shop": "Pasta",
        "store": "Meijer"
      },
      {
        "qty": "for serving",
        "item": "Freshly grated Parmigiano-Reggiano",
        "shop": "Parmigiano-Reggiano"
      }
    ],
    "steps": [
      "Put the tomatoes with their juice, butter, onion halves and some salt in a saucepan.",
      "Cook uncovered over very low, steady heat about 45 minutes, until the butter separates and floats on top.",
      "Stir now and then, mashing big tomato pieces against the pan with a wooden spoon.",
      "Taste and adjust the salt.",
      "Meanwhile cook the pasta in salted water until al dente.",
      "Lift out and discard the onion, then toss the sauce with the drained pasta.",
      "Serve with grated Parmigiano-Reggiano."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "lemon-garlic-chicken",
    "name": "Lemon–garlic roast chicken",
    "emoji": "🍋",
    "source": "Ina Garten / Food Network",
    "site": "Food Network",
    "sourceUrl": "https://www.foodnetwork.com/recipes/ina-garten/lemon-and-garlic-roast-chicken-recipe-1943298",
    "time": "1 hr 55 min",
    "prep": "20 min",
    "cook": "1 hr 35 min",
    "servings": "3 to 4",
    "tags": [
      "weeknight",
      "kid-friendly",
      "one-pan",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1 (5 to 6-pound)",
        "item": "Roasting chicken",
        "shop": "Roasting chicken",
        "store": "Meijer"
      },
      {
        "qty": "to taste",
        "item": "Kosher salt",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "to taste",
        "item": "Freshly ground black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1 large bunch",
        "item": "Fresh thyme",
        "shop": "Fresh thyme",
        "store": "Aldi"
      },
      {
        "qty": "4",
        "item": "Lemons",
        "shop": "Lemons",
        "store": "Aldi"
      },
      {
        "qty": "3 heads",
        "item": "Garlic, cut in 1/2 crosswise",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "2 tablespoons",
        "item": "Butter, melted",
        "shop": "Butter"
      },
      {
        "qty": "1/2 pound",
        "item": "Sliced bacon",
        "shop": "Bacon"
      },
      {
        "qty": "1 cup",
        "item": "White wine",
        "shop": "White wine"
      },
      {
        "qty": "1/2 cup",
        "item": "Chicken stock",
        "shop": "Chicken stock",
        "pantry": true
      }
    ],
    "steps": [
      "Heat the oven to 425°F.",
      "Remove the giblets, rinse and trim the chicken, pat it dry and set it in a large roasting pan.",
      "Salt and pepper the cavity, then stuff it with most of the thyme (save some), 1 halved lemon and 2 garlic halves.",
      "Brush the skin with the melted butter, season again, tie the legs and tuck the wing tips.",
      "Scatter 2 quartered lemons and the remaining garlic around the bird and lay the bacon over the top.",
      "Roast 1 hour, remove the bacon and set it aside, then roast 30 minutes more until the juices run clear between leg and thigh.",
      "Move the chicken to a platter and tent with foil.",
      "Pour off all but 2 Tbsp fat, add the wine and stock, boil, then simmer about 5 minutes until reduced by half.",
      "Carve and serve with the bacon, roasted garlic, reserved thyme, a sliced lemon and the pan gravy."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "sheet-pan-chicken-potatoes",
    "name": "Crispy sheet-pan chicken & potatoes",
    "emoji": "🍗",
    "source": "Ree Drummond / Food Network",
    "site": "Food Network",
    "sourceUrl": "https://www.foodnetwork.com/recipes/ree-drummond/lemon-thyme-sheet-pan-chicken-and-potatoes-12252918",
    "time": "1 hr 15 min",
    "prep": null,
    "cook": null,
    "servings": "4 to 6",
    "tags": [
      "weeknight",
      "one-pan",
      "kid-friendly",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1/3 cup",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 tablespoon",
        "item": "Kosher salt",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "1 1/2 teaspoons",
        "item": "Roughly chopped fresh thyme",
        "shop": "Fresh thyme"
      },
      {
        "qty": "1 1/4 teaspoons",
        "item": "Freshly ground black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "4 cloves",
        "item": "Garlic, chopped",
        "shop": "Garlic"
      },
      {
        "qty": "1",
        "item": "Lemon, grated zest and juice",
        "shop": "Lemon",
        "store": "Aldi"
      },
      {
        "qty": "1",
        "item": "Lemon, cut into wedges",
        "shop": "Lemon",
        "store": "Aldi"
      },
      {
        "qty": "6 (4 to 4 1/2 pounds)",
        "item": "Skin-on, bone-in chicken thighs",
        "shop": "Bone-in chicken thighs",
        "store": "Meijer"
      },
      {
        "qty": "2 pounds (6 medium)",
        "item": "Red potatoes, cut into 1-inch pieces",
        "shop": "Red potatoes",
        "store": "Aldi"
      },
      {
        "qty": "1",
        "item": "Red onion, sliced",
        "shop": "Red onion"
      },
      {
        "qty": "2 tablespoons",
        "item": "Finely chopped fresh parsley",
        "shop": "Fresh parsley"
      }
    ],
    "steps": [
      "Heat the oven to 425°F.",
      "Whisk the olive oil, salt, thyme, pepper, garlic, lemon zest and lemon juice together in a large bowl.",
      "Spread the chicken, potatoes, red onion and lemon wedges on a sheet pan.",
      "Pour the oil mixture over the pan and toss to coat everything.",
      "Set the thighs skin-side up with space between them.",
      "Roast on the middle rack 45 to 50 minutes, turning the pan around halfway, until the skin is golden and the chicken reads 165°F away from the bone.",
      "Move it all to a platter, scatter the parsley, spoon the pan juices over and squeeze the roasted lemons on the chicken."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "sheet-pan-gnocchi",
    "name": "Sheet-pan gnocchi & tomatoes",
    "emoji": "🥔",
    "source": "Kate Williams / The Atlanta Journal-Constitution",
    "site": "The Atlanta Journal-Constitution (AJC)",
    "sourceUrl": "https://www.ajc.com/food-and-dining/2025/07/a-sheet-pan-makes-weeknight-gnocchi-a-snap",
    "time": null,
    "prep": null,
    "cook": null,
    "servings": "4 to 6",
    "tags": [
      "weeknight",
      "one-pan",
      "vegetarian",
      "summer",
      "fall"
    ],
    "ingredients": [
      {
        "qty": "2 packages (14 to 16 oz each)",
        "item": "Shelf-stable gnocchi",
        "shop": "Shelf-stable gnocchi",
        "store": "Meijer"
      },
      {
        "qty": "6 tablespoons",
        "item": "Extra-virgin olive oil, divided",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "qty": "2 pints",
        "item": "Cherry tomatoes",
        "shop": "Cherry tomatoes",
        "store": "Aldi"
      },
      {
        "qty": "2 cloves",
        "item": "Garlic, grated",
        "shop": "Garlic"
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Kosher salt",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "1 (8 oz) ball",
        "item": "Fresh mozzarella, torn into bite-size pieces and patted dry on a paper towel",
        "shop": "Fresh mozzarella",
        "store": "Meijer"
      },
      {
        "qty": "1/4 cup",
        "item": "Chopped fresh basil leaves",
        "shop": "Fresh basil leaves",
        "store": "Aldi"
      }
    ],
    "steps": [
      "Heat the oven to 450°F.",
      "Toss the gnocchi with 4 tablespoons of the oil on a rimmed sheet pan, breaking up clumps, and spread in one layer.",
      "Bake about 15 minutes, until puffed and golden.",
      "Meanwhile, stir the tomatoes, garlic, salt and the last 2 tablespoons oil together in a bowl and let sit.",
      "Pull out the pan, add the tomato mixture, spread everything flat again and scatter the mozzarella on top.",
      "Bake about 10 minutes more, until the tomatoes pop and the cheese melts and browns a little.",
      "Top with the basil and serve."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "chicken-tacos",
    "name": "Everyday chicken tacos",
    "emoji": "🌮",
    "source": "Pati Jinich",
    "site": "Pati Jinich (patijinich.com)",
    "sourceUrl": "https://patijinich.com/lime-rubbed-chicken-tacos-with-corn-guacamole/",
    "time": null,
    "prep": null,
    "cook": "55 min",
    "servings": "6 to 8",
    "tags": [
      "weeknight",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "1 1/2 pounds",
        "item": "Boneless chicken breasts",
        "shop": "Boneless chicken breasts",
        "store": "Meijer"
      },
      {
        "qty": "2 tablespoons",
        "item": "Fresh lime juice (for the chicken)",
        "shop": "Limes",
        "store": "Aldi"
      },
      {
        "qty": "2 tablespoons",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/4 teaspoon",
        "item": "Freshly ground black pepper, or to taste",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1 tablespoon",
        "item": "Chopped fresh rosemary, or 1/4 teaspoon dried",
        "shop": "Fresh rosemary"
      },
      {
        "qty": "2 large",
        "item": "Ripe Mexican avocados, halved, pitted, and diced",
        "shop": "Ripe Mexican avocados",
        "store": "Aldi"
      },
      {
        "qty": "1",
        "item": "Jalapeño, roasted and chopped, or to taste",
        "shop": "Jalapeño"
      },
      {
        "qty": "2",
        "item": "Garlic cloves, roasted in their skins, peeled, and minced",
        "shop": "Garlic cloves"
      },
      {
        "qty": "3/4 cup",
        "item": "Corn kernels, shaved from the cob or cooked from thawed",
        "shop": "Corn kernels",
        "store": "Meijer"
      },
      {
        "qty": "3/4 cup",
        "item": "Cherry or grape tomatoes, halved or chopped",
        "shop": "Cherry or grape tomatoes"
      },
      {
        "qty": "1 tablespoon",
        "item": "Fresh lime juice (for the guacamole)",
        "shop": "Limes",
        "store": "Aldi"
      },
      {
        "qty": "3/4 teaspoon",
        "item": "Kosher or sea salt, or to taste",
        "shop": "Kosher or sea salt",
        "pantry": true
      },
      {
        "qty": "10 to 12",
        "item": "Corn tortillas, homemade or store-bought",
        "shop": "Corn tortillas",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Mix the 2 tablespoons lime juice, olive oil, 1/2 teaspoon salt, pepper and rosemary, pour over the chicken, cover and refrigerate 30 minutes to 12 hours.",
      "Heat a little corn or safflower oil in a skillet or grill pan over medium-high heat.",
      "Cook the chicken about 5 minutes per side, until golden and cooked through.",
      "Let it cool on a board, then cut on the diagonal into strips about 1/2 inch wide.",
      "Broil the jalapeño and unpeeled garlic 6 to 9 minutes, until soft and charred; peel the garlic and mince it with the chile.",
      "Gently fold the garlic and chile into the diced avocado, then add the corn, tomatoes, 1 tablespoon lime juice and salt.",
      "Warm the tortillas on a hot skillet or comal over medium-low heat, about 1 minute per side, and keep them wrapped in a towel.",
      "Set out the chicken, guacamole and tortillas so everyone builds their own tacos."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "shrimp-greens-pasta",
    "name": "Garlicky shrimp & greens pasta",
    "emoji": "🦐",
    "source": "Food Network Kitchen",
    "site": "Food Network",
    "sourceUrl": "https://www.foodnetwork.com/recipes/food-network-kitchen/angel-hair-pasta-with-shrimp-and-greens-3364818",
    "time": "30 min",
    "prep": "15 min",
    "cook": "15 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "pasta",
      "spring",
      "summer"
    ],
    "ingredients": [
      {
        "qty": "3 tablespoons",
        "item": "Extra-virgin olive oil",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "qty": "4 cloves",
        "item": "Garlic, chopped",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "1 pint",
        "item": "Cherry tomatoes, halved",
        "shop": "Cherry tomatoes"
      },
      {
        "qty": "",
        "item": "Kosher salt",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "8 ounces",
        "item": "Angel-hair pasta",
        "shop": "Angel-hair pasta",
        "store": "Meijer"
      },
      {
        "qty": "8 cups",
        "item": "Chopped escarole, kale and/or Swiss chard",
        "shop": "Kale or Swiss chard"
      },
      {
        "qty": "1 pound",
        "item": "Medium shrimp, peeled and deveined",
        "shop": "Shrimp",
        "store": "Meijer"
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Red pepper flakes",
        "shop": "Red pepper flakes",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Freshly ground pepper",
        "shop": "Pepper",
        "pantry": true
      },
      {
        "qty": "1/2 cup",
        "item": "Fresh basil, chopped",
        "shop": "Fresh basil"
      },
      {
        "qty": "1/2",
        "item": "Lemon, grated zest and juice",
        "shop": "Lemon",
        "store": "Aldi"
      }
    ],
    "steps": [
      "Bring a big pot of salted water to a boil and cook the pasta as the package says, tossing the greens into the pot near the end.",
      "Drain, rinse with cold water and put the pasta and greens in a large bowl.",
      "Season the shrimp with the red pepper flakes, 1/2 teaspoon salt and some black pepper.",
      "Heat the olive oil in a large skillet over medium-high heat and cook the garlic about 1 minute, until golden.",
      "Add the shrimp and cook about 3 minutes per side, until pink.",
      "Add the tomatoes and stir often about 2 minutes, until they start to soften.",
      "Tip the shrimp mixture into the pasta bowl with the basil, lemon zest and lemon juice and toss."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "skillet-chicken-pot-pie",
    "name": "Skillet chicken pot pie",
    "emoji": "🥧",
    "source": "America's Test Kitchen",
    "site": "America's Test Kitchen",
    "sourceUrl": "https://www.americastestkitchen.com/recipes/13178-skillet-chicken-pot-pie-with-puff-pastry-crust",
    "time": "1 hr 45 min",
    "prep": null,
    "cook": null,
    "servings": "4 to 6",
    "tags": [
      "comfort",
      "fall",
      "winter",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "4 tablespoons",
        "item": "Unsalted butter",
        "shop": "Unsalted butter"
      },
      {
        "qty": "4",
        "item": "Carrots, peeled and sliced 1/4 inch thick",
        "shop": "Carrots",
        "store": "Meijer"
      },
      {
        "qty": "2",
        "item": "Celery ribs, cut into 1/4-inch pieces",
        "shop": "Celery ribs"
      },
      {
        "qty": "1",
        "item": "Onion, chopped fine",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "",
        "item": "Salt and pepper",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Minced fresh thyme or 1/4 teaspoon dried",
        "shop": "Fresh thyme"
      },
      {
        "qty": "6 tablespoons",
        "item": "All-purpose flour",
        "shop": "All-purpose flour",
        "pantry": true
      },
      {
        "qty": "2 cups",
        "item": "Chicken broth",
        "shop": "Chicken broth",
        "pantry": true
      },
      {
        "qty": "1 1/2 pounds",
        "item": "Boneless, skinless chicken breasts, trimmed",
        "shop": "Boneless skinless chicken breasts",
        "store": "Meijer"
      },
      {
        "qty": "1/2 cup",
        "item": "Frozen peas",
        "shop": "Frozen peas",
        "store": "Meijer"
      },
      {
        "qty": "1/4 cup",
        "item": "Heavy cream",
        "shop": "Heavy cream",
        "store": "Meijer"
      },
      {
        "qty": "3 tablespoons",
        "item": "Minced fresh parsley",
        "shop": "Fresh parsley"
      },
      {
        "qty": "1 tablespoon",
        "item": "Dry sherry",
        "shop": "Sherry"
      },
      {
        "qty": "1 (9 1/2 by 9-inch) sheet",
        "item": "Puff pastry, thawed",
        "shop": "Puff pastry",
        "store": "Meijer"
      },
      {
        "qty": "1 large",
        "item": "Egg, lightly beaten with 2 tablespoons water",
        "shop": "Egg"
      }
    ],
    "steps": [
      "Thaw the puff pastry ahead (overnight in the fridge or 30 to 60 minutes on the counter). Heat the oven to 400°F with a rack in the middle.",
      "Melt the butter in a 12-inch oven-safe skillet over medium heat and cook the carrots, celery, onion, 1/4 teaspoon salt and 1/4 teaspoon pepper until soft, about 5 minutes.",
      "Stir in the thyme for 30 seconds, then the flour, and cook 2 minutes.",
      "Slowly whisk in the broth, scraping the bottom, and bring to a simmer.",
      "Nestle in the chicken breasts, cover, and simmer gently 15 to 20 minutes, flipping once, until the chicken hits 160°F and the sauce has thickened.",
      "Shred the chicken into bite-size pieces and return it to the pan with the peas, cream, parsley and sherry; season to taste.",
      "Roll the pastry to a 12-inch square on a floured counter and lay it over the filling, letting the edges hang over.",
      "Cut four 2-inch vents in the middle and brush with the egg wash.",
      "Bake 30 to 35 minutes, turning the pan halfway, until the crust is deep golden and the filling bubbles.",
      "Let it cool 10 minutes before serving; the handle stays very hot."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "flank-steak-corn-salad",
    "name": "Grilled flank steak & corn salad",
    "emoji": "🥩",
    "source": "Sylvia Fountaine / Feasting At Home",
    "site": "Feasting At Home",
    "sourceUrl": "https://feastingathome.com/grilled-flank-steak-with-corn-radish-salad",
    "time": "35 min",
    "prep": "20 min",
    "cook": "15 min",
    "servings": "4",
    "tags": [
      "grill",
      "summer",
      "weeknight"
    ],
    "ingredients": [
      {
        "qty": "1 1/2 to 2 lb",
        "item": "Flank steak",
        "shop": "Flank steak",
        "store": "Meijer"
      },
      {
        "qty": "1 1/2 tsp",
        "item": "Kosher salt (for the steak)",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "1 1/2 tsp",
        "item": "Smoked paprika",
        "shop": "Smoked paprika",
        "pantry": true
      },
      {
        "qty": "1 1/2 tsp",
        "item": "Cumin",
        "shop": "Cumin",
        "pantry": true
      },
      {
        "qty": "3 ears",
        "item": "Corn on the cob, husked and cleaned",
        "shop": "Corn on the cob",
        "store": "Aldi"
      },
      {
        "qty": "10",
        "item": "Radishes, very thinly sliced",
        "shop": "Radishes"
      },
      {
        "qty": "1/4 (about 1/4 cup)",
        "item": "Red onion, very thinly sliced",
        "shop": "Red onion"
      },
      {
        "qty": "1/4 cup",
        "item": "Chopped Italian parsley",
        "shop": "Italian parsley"
      },
      {
        "qty": "1/2 tsp",
        "item": "Salt (for the salad)",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/4 tsp",
        "item": "Cracked black pepper",
        "shop": "Cracked black pepper",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Ground coriander",
        "shop": "Ground coriander",
        "pantry": true
      },
      {
        "qty": "1/8 cup (about 2 tbsp)",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1/4 cup (about 2 limes)",
        "item": "Fresh lime juice",
        "shop": "Limes",
        "store": "Aldi"
      }
    ],
    "steps": [
      "Heat the grill to medium-high.",
      "Mix the salt, cumin and smoked paprika and rub it on both sides of the steak; let it sit at room temperature up to 30 minutes.",
      "Brush any silk off the corn and grill the ears a few minutes per side.",
      "Cut the kernels off into a large bowl and add the radishes, red onion and parsley.",
      "Add the lime juice, olive oil, salt, pepper and coriander and toss; set aside or chill up to 3 hours.",
      "Grill the steak over high heat until well charred, about 5 minutes per side for medium-rare.",
      "Rest the steak 10 minutes, slice thin against the grain and serve with the corn salad."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "slow-cooker-pot-roast",
    "name": "Slow-cooker pot roast",
    "emoji": "🍖",
    "source": "Nagi / RecipeTin Eats",
    "site": "RecipeTin Eats",
    "sourceUrl": "https://www.recipetineats.com/slow-cooker-beef-pot-roast/",
    "time": "8 hr 35 min",
    "prep": "15 min",
    "cook": "8 hr 20 min",
    "servings": "8",
    "tags": [
      "slow-cooker",
      "comfort",
      "fall",
      "winter",
      "make-ahead"
    ],
    "ingredients": [
      {
        "qty": "2 kg / 4 lb",
        "item": "Beef chuck roast, rolled",
        "shop": "Beef chuck roast",
        "store": "Meijer"
      },
      {
        "qty": "1 tsp each",
        "item": "Salt and pepper",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "2 tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 large",
        "item": "Onion, cut into large dice",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "5",
        "item": "Garlic cloves, peeled and smashed",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "qty": "5",
        "item": "Carrots, peeled and cut into 2.5 cm / 1\" pieces",
        "shop": "Carrots",
        "store": "Aldi"
      },
      {
        "qty": "3",
        "item": "Celery stalks, cut into 4 cm / 1.5\" pieces",
        "shop": "Celery stalks"
      },
      {
        "qty": "1 cup (250 ml)",
        "item": "Dry red wine (or substitute beef broth)",
        "shop": "Red wine"
      },
      {
        "qty": "3 cups (750 ml)",
        "item": "Beef broth, salt reduced",
        "shop": "Beef broth",
        "pantry": true
      },
      {
        "qty": "1/3 cup (50 g)",
        "item": "Plain (all-purpose) flour",
        "shop": "Plain flour",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Dried rosemary",
        "shop": "Dried rosemary",
        "pantry": true
      },
      {
        "qty": "1 1/2 tsp",
        "item": "Dried thyme",
        "shop": "Dried thyme",
        "pantry": true
      },
      {
        "qty": "750 g / 1.5 lb",
        "item": "Potatoes, peeled and cut into 2.5 cm / 1\" pieces",
        "shop": "Potatoes",
        "store": "Aldi"
      }
    ],
    "steps": [
      "Pat the beef dry and season it all over with the salt and pepper.",
      "Brown the beef in the oil in a skillet over high heat, about 7 minutes, until it has a dark crust on all sides, then put it in the slow cooker.",
      "In the same skillet, cook the onion and garlic about 2 minutes, until browned.",
      "Pour in the wine (or broth), simmer until reduced by half, and add it all to the slow cooker.",
      "Stir the flour into about 1 cup of the broth and pour it in.",
      "Add the rest of the broth, the carrots, celery, rosemary and thyme.",
      "Cover and cook on LOW for 5 hours.",
      "Add the potatoes and cook on LOW 3 hours more.",
      "Rest the beef 5 minutes, slice it thick, adjust the sauce's salt and pepper, and serve with the vegetables and sauce."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "chili",
    "name": "Chili",
    "emoji": "🌶️",
    "source": "Beth Moncel / Budget Bytes",
    "site": "Budget Bytes",
    "sourceUrl": "https://www.budgetbytes.com/basic-chili",
    "time": "50 min",
    "prep": "5 min",
    "cook": "45 min",
    "servings": "6",
    "tags": [
      "weeknight",
      "comfort",
      "fall",
      "winter",
      "make-ahead"
    ],
    "ingredients": [
      {
        "qty": "2 Tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 (290 g, about 2 cups)",
        "item": "Yellow onion, small dice",
        "shop": "Yellow onion",
        "store": "Aldi"
      },
      {
        "qty": "2 (1 Tbsp)",
        "item": "Garlic cloves, minced",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "qty": "1 lb. (450 g)",
        "item": "Ground beef",
        "shop": "Ground beef",
        "store": "Meijer"
      },
      {
        "qty": "15.5 oz. can (439 g)",
        "item": "Kidney beans, drained & rinsed",
        "shop": "Kidney beans",
        "store": "Meijer"
      },
      {
        "qty": "15.25 oz. can (432 g)",
        "item": "Black beans, drained & rinsed",
        "shop": "Black beans",
        "store": "Meijer"
      },
      {
        "qty": "14.5 oz. can (411 g)",
        "item": "Diced tomatoes, with juices",
        "shop": "Tomatoes",
        "store": "Meijer"
      },
      {
        "qty": "6 oz. can (170 g)",
        "item": "Tomato paste",
        "shop": "Tomato paste",
        "store": "Meijer"
      },
      {
        "qty": "1 cup (250 ml)",
        "item": "Water",
        "shop": "Water",
        "pantry": true
      },
      {
        "qty": "1 Tbsp",
        "item": "Chili powder",
        "shop": "Chili powder",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Ground cumin",
        "shop": "Ground cumin",
        "pantry": true
      },
      {
        "qty": "1/4 tsp",
        "item": "Cayenne powder",
        "shop": "Cayenne powder",
        "pantry": true
      },
      {
        "qty": "1/4 tsp",
        "item": "Garlic powder",
        "shop": "Garlic powder",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Onion powder",
        "shop": "Onion powder",
        "pantry": true
      },
      {
        "qty": "1/2 Tbsp",
        "item": "Brown sugar",
        "shop": "Brown sugar",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Black pepper (freshly cracked)",
        "shop": "Black pepper",
        "pantry": true
      }
    ],
    "steps": [
      "Dice the onion, mince the garlic, drain and rinse both cans of beans, and measure the spices.",
      "Heat the oil in a large pot over medium heat and cook the onion and garlic until the onion is soft and see-through.",
      "Add the ground beef, break it into crumbles, and cook until no pink remains.",
      "Stir in both beans, the diced tomatoes with their juice, the tomato paste and 1 cup water.",
      "Add all the seasonings and stir until the tomato paste is fully mixed in.",
      "Cover, turn the heat to low and simmer at least 30 minutes, stirring now and then; add a splash of water if it gets too thick.",
      "Taste, adjust the salt and spices, and serve hot with toppings."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "sheet-pan-sausage-veggies",
    "name": "Sheet-pan sausage & veggies",
    "emoji": "🌭",
    "source": "Holly Nilsson / Spend With Pennies",
    "site": "Spend With Pennies",
    "sourceUrl": "https://www.spendwithpennies.com/roasted-sausage-and-potatoes/",
    "time": "1 hr",
    "prep": "25 min",
    "cook": "35 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "one-pan",
      "fall",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1 lb",
        "item": "Baby, Yukon gold, or red potatoes, cut into 1-inch pieces",
        "shop": "Baby potatoes",
        "store": "Aldi"
      },
      {
        "qty": "1 lb",
        "item": "Smoked sausage, cut into ½-inch slices",
        "shop": "Smoked sausage",
        "store": "Meijer"
      },
      {
        "qty": "1",
        "item": "Red or green bell pepper, diced",
        "shop": "Red or green bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "½ medium",
        "item": "Zucchini, cut into ½-inch slices",
        "shop": "Zucchini"
      },
      {
        "qty": "½",
        "item": "Red onion, cut into ½-inch pieces",
        "shop": "Red onion",
        "store": "Aldi"
      },
      {
        "group": "Dressing",
        "qty": "2 tablespoons",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "1½ teaspoons",
        "item": "Red wine vinegar",
        "shop": "Red wine vinegar",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "½ teaspoon",
        "item": "Dijon mustard",
        "shop": "Dijon mustard",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "½ teaspoon",
        "item": "Dried basil",
        "shop": "Dried basil",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "½ teaspoon",
        "item": "Salt, or to taste",
        "shop": "Salt",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "¼ teaspoon",
        "item": "Red pepper flakes",
        "shop": "Red pepper flakes",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "¼ teaspoon",
        "item": "Black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "group": "Dressing",
        "qty": "1 clove",
        "item": "Garlic, minced",
        "shop": "Garlic"
      }
    ],
    "steps": [
      "Heat the oven to 425°F.",
      "Whisk all the dressing ingredients together in a small bowl.",
      "Toss the potatoes with 1 tablespoon of the dressing, spread on a sheet pan and roast 20 minutes.",
      "Meanwhile, toss the sausage, pepper, zucchini and onion with the rest of the dressing.",
      "Add the sausage and vegetables to the pan and stir everything together.",
      "Turn the oven up to 450°F and roast 15 to 20 minutes more, until the vegetables are tender.",
      "Broil about 2 minutes to brown, then serve."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "sheet-pan-salmon-asparagus",
    "name": "Sheet-pan salmon & asparagus",
    "emoji": "🐟",
    "source": "Natasha Kravchuk / Natasha's Kitchen",
    "site": "Natasha's Kitchen",
    "sourceUrl": "https://natashaskitchen.com/one-pan-salmon-and-asparagus/",
    "time": "25 min",
    "prep": "10 min",
    "cook": "15 min",
    "servings": "6",
    "tags": [
      "weeknight",
      "quick",
      "one-pan",
      "spring"
    ],
    "ingredients": [
      {
        "qty": "1.5–2 lb",
        "item": "Salmon fillet",
        "shop": "Salmon fillet",
        "store": "Meijer"
      },
      {
        "qty": "2 lb",
        "item": "Asparagus (2 bunches)",
        "shop": "Asparagus",
        "store": "Aldi"
      },
      {
        "qty": "",
        "item": "Salt and black pepper",
        "shop": "Salt and black pepper",
        "pantry": true
      },
      {
        "qty": "1 Tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1/2 large",
        "item": "Lemon, sliced into rings",
        "shop": "Lemon",
        "store": "Aldi"
      },
      {
        "group": "Garlic herb butter",
        "qty": "6 Tbsp (85 g)",
        "item": "Unsalted butter, softened",
        "shop": "Unsalted butter"
      },
      {
        "group": "Garlic herb butter",
        "qty": "2 Tbsp",
        "item": "Fresh lemon juice, about 1/2 large lemon",
        "shop": "Lemons",
        "store": "Aldi"
      },
      {
        "group": "Garlic herb butter",
        "qty": "2",
        "item": "Garlic cloves, pressed",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "group": "Garlic herb butter",
        "qty": "2 Tbsp",
        "item": "Fresh parsley, finely chopped, plus extra to garnish",
        "shop": "Fresh parsley"
      },
      {
        "group": "Garlic herb butter",
        "qty": "1 tsp",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "group": "Garlic herb butter",
        "qty": "1/4 tsp",
        "item": "Black pepper",
        "shop": "Black pepper",
        "pantry": true
      }
    ],
    "steps": [
      "Heat the oven to 450°F with a rack in the upper third; line a rimmed sheet pan with parchment.",
      "Mash the softened butter with the lemon juice, garlic, parsley, salt and pepper until smooth.",
      "Lay the salmon skin-side down in the middle of the pan.",
      "Snap the tough ends off the asparagus and arrange the spears around the fish.",
      "Drizzle with olive oil, toss the asparagus to coat, and season fish and asparagus with salt and pepper.",
      "Spread about three-quarters of the butter over the salmon, dot the rest on the asparagus, and lay lemon slices on top.",
      "Bake 10 to 12 minutes (about 10 for a 1.5 lb fillet, 12 for 2 lb).",
      "Broil on high 2 to 3 minutes, until the salmon is golden and flakes easily."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "chicken-wild-rice-soup",
    "name": "Chicken & wild rice soup",
    "emoji": "🍲",
    "source": "Jennifer Segal / Once Upon a Chef",
    "site": "Once Upon a Chef",
    "sourceUrl": "https://www.onceuponachef.com/recipes/creamy-chicken-wild-rice-soup.html",
    "time": "1 hr 15 min",
    "prep": "20 min",
    "cook": "55 min",
    "servings": "8",
    "tags": [
      "soup",
      "comfort",
      "fall",
      "winter",
      "make-ahead"
    ],
    "ingredients": [
      {
        "qty": "4 tablespoons",
        "item": "Unsalted butter",
        "shop": "Unsalted butter"
      },
      {
        "qty": "3",
        "item": "Celery ribs, diced into ½-inch chunks",
        "shop": "Celery ribs",
        "store": "Aldi"
      },
      {
        "qty": "2",
        "item": "Carrots, diced into ½-inch chunks",
        "shop": "Carrots",
        "store": "Aldi"
      },
      {
        "qty": "1 medium",
        "item": "Onion, diced into ½-inch chunks",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "2 cloves",
        "item": "Garlic, minced",
        "shop": "Garlic"
      },
      {
        "qty": "2 teaspoons",
        "item": "Finely chopped fresh thyme (or ¾ teaspoon dried)",
        "shop": "Fresh thyme"
      },
      {
        "qty": "½ teaspoon",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "½ teaspoon",
        "item": "Freshly ground black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "¼ cup",
        "item": "All-purpose flour",
        "shop": "All-purpose flour",
        "pantry": true
      },
      {
        "qty": "2 quarts (8 cups)",
        "item": "Chicken broth, best quality such as Swanson",
        "shop": "Chicken broth",
        "pantry": true
      },
      {
        "qty": "2 cups",
        "item": "Water",
        "shop": "Water",
        "pantry": true
      },
      {
        "qty": "1 cup (5 oz)",
        "item": "Wild rice blend (such as Lundberg)",
        "shop": "Wild rice blend",
        "store": "Meijer"
      },
      {
        "qty": "4 cups",
        "item": "Cooked chicken or turkey, cut into bite-size pieces",
        "shop": "Cooked chicken",
        "store": "Meijer"
      },
      {
        "qty": "1 cup",
        "item": "Heavy cream",
        "shop": "Heavy cream",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Melt the butter in a large pot or Dutch oven over medium heat.",
      "Add the celery, carrots, onion, garlic, thyme, salt and pepper; cook about 10 minutes, stirring now and then, until the vegetables start to soften.",
      "Sprinkle in the flour and stir for about 3 minutes, until the vegetables are coated and lightly browned.",
      "Pour in the broth and water, add the rice, and bring to a boil.",
      "Lower to medium-low and simmer uncovered 40 to 45 minutes, stirring occasionally, until the rice and vegetables are tender.",
      "Stir in the cooked chicken and the cream and heat through for a few minutes.",
      "Taste, adjust salt and pepper, and serve.",
      "For leftovers, thin with a little broth or water when reheating, since the rice keeps soaking up liquid."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "tomato-soup-grilled-cheese",
    "name": "Tomato soup & grilled cheese",
    "emoji": "🍅",
    "source": "Rachael Ray / Food Network",
    "site": "Food Network",
    "sourceUrl": "https://www.foodnetwork.com/recipes/rachael-ray/tomato-soup-and-grilled-cheese-2372223",
    "time": "30 min",
    "prep": null,
    "cook": null,
    "servings": "4",
    "tags": [
      "soup",
      "vegetarian",
      "quick",
      "winter",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1 tablespoon",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "2 tablespoons",
        "item": "Butter, plus some softened butter for the sandwiches",
        "shop": "Butter"
      },
      {
        "qty": "4 cloves",
        "item": "Garlic, sliced or chopped",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "2",
        "item": "Onions, chopped",
        "shop": "Onions",
        "store": "Aldi"
      },
      {
        "qty": "2 tablespoons",
        "item": "Fresh thyme leaves, chopped",
        "shop": "Fresh thyme leaves"
      },
      {
        "qty": "1 round tablespoon",
        "item": "Smoked sweet paprika",
        "shop": "Smoked sweet paprika",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Salt and pepper",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "2 tablespoons",
        "item": "Tomato paste",
        "shop": "Tomato paste",
        "store": "Meijer"
      },
      {
        "qty": "One 32-ounce can",
        "item": "San Marzano tomatoes",
        "shop": "San Marzano tomatoes",
        "store": "Meijer"
      },
      {
        "qty": "4 cups",
        "item": "Chicken or vegetable stock",
        "shop": "Chicken or vegetable stock",
        "pantry": true
      },
      {
        "qty": "8 slices",
        "item": "Pumpernickel bread",
        "shop": "Pumpernickel bread",
        "store": "Meijer"
      },
      {
        "qty": "8 slices",
        "item": "Emmentaler cheese",
        "shop": "Emmentaler cheese",
        "store": "Meijer"
      },
      {
        "qty": "1/4 cup",
        "item": "Heavy cream",
        "shop": "Heavy cream",
        "store": "Meijer"
      },
      {
        "qty": "1/4 cup",
        "item": "Finely chopped chives, for garnish",
        "shop": "Chives"
      }
    ],
    "steps": [
      "Set a griddle pan over medium heat to preheat for the sandwiches.",
      "In a soup pot over medium-high heat, warm the oil and melt in 2 tablespoons butter.",
      "Add the garlic, onions, thyme, paprika, salt and pepper; partly cover and cook about 10 minutes until soft.",
      "Stir in the tomato paste and cook about 2 minutes.",
      "Add 2 cups of the stock, then move the mixture to a food processor with the tomatoes and blend until smooth.",
      "Pour it back into the pot, add the other 2 cups of stock, and keep at a low simmer.",
      "Butter one side of each bread slice; sandwich 2 cheese slices between 2 slices, buttered sides out.",
      "Griddle the sandwiches until the bread is crisp and the cheese has melted.",
      "Stir the cream into the soup just before serving, top with chives, and serve with the sandwiches for dipping."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "fish-tacos",
    "name": "Fish tacos",
    "emoji": "🐠",
    "source": "Maria Lichty / Two Peas & Their Pod",
    "site": "Two Peas & Their Pod",
    "sourceUrl": "https://www.twopeasandtheirpod.com/fish-tacos",
    "time": "30 min",
    "prep": "20 min",
    "cook": "10 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "summer"
    ],
    "ingredients": [
      {
        "qty": "1½ lb",
        "item": "Cod (tilapia or halibut also work)",
        "shop": "Cod"
      },
      {
        "qty": "Juice of 1 large lime (2 tablespoons)",
        "item": "Lime juice",
        "shop": "Limes",
        "store": "Aldi"
      },
      {
        "qty": "1 tablespoon",
        "item": "Chili powder",
        "shop": "Chili powder",
        "pantry": true
      },
      {
        "qty": "1½ teaspoons",
        "item": "Ground cumin",
        "shop": "Ground cumin",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Smoked paprika",
        "shop": "Smoked paprika",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Kosher salt",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "½ teaspoon",
        "item": "Garlic powder",
        "shop": "Garlic powder",
        "pantry": true
      },
      {
        "qty": "¼ teaspoon",
        "item": "Black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "3 tablespoons",
        "item": "Avocado oil or olive oil",
        "shop": "Avocado oil or olive oil",
        "pantry": true
      },
      {
        "group": "Slaw",
        "qty": "1½ cups",
        "item": "Thinly sliced red cabbage",
        "shop": "Red cabbage",
        "store": "Aldi"
      },
      {
        "group": "Slaw",
        "qty": "1½ cups",
        "item": "Thinly sliced green cabbage",
        "shop": "Green cabbage",
        "store": "Aldi"
      },
      {
        "group": "Slaw",
        "qty": "½ cup",
        "item": "Shredded carrots",
        "shop": "Carrots"
      },
      {
        "group": "Slaw",
        "qty": "1 tablespoon",
        "item": "Apple cider vinegar",
        "shop": "Apple cider vinegar",
        "pantry": true
      },
      {
        "group": "Slaw",
        "qty": "1 tablespoon",
        "item": "Honey or hot honey",
        "shop": "Honey or hot honey",
        "pantry": true
      },
      {
        "group": "Slaw",
        "qty": "",
        "item": "Kosher salt and black pepper, to taste",
        "shop": "Kosher salt and black pepper",
        "pantry": true
      },
      {
        "group": "Lime crema",
        "qty": "1 cup",
        "item": "Sour cream or plain Greek yogurt",
        "shop": "Sour cream or plain Greek yogurt",
        "store": "Meijer"
      },
      {
        "group": "Lime crema",
        "qty": "2 to 3 tablespoons",
        "item": "Fresh lime juice",
        "shop": "Limes",
        "store": "Aldi"
      },
      {
        "group": "Lime crema",
        "qty": "¼ cup",
        "item": "Finely chopped cilantro",
        "shop": "Cilantro",
        "store": "Aldi"
      },
      {
        "group": "Lime crema",
        "qty": "",
        "item": "Kosher salt and black pepper, to taste",
        "shop": "Kosher salt and black pepper",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Corn or flour tortillas",
        "shop": "Corn or flour tortillas",
        "store": "Meijer"
      },
      {
        "qty": "",
        "item": "Toppings: avocado slices, jalapeño slices, pickled red onions, cotija cheese, lime wedges",
        "shop": "Avocado"
      }
    ],
    "steps": [
      "Pat the fish dry, squeeze the lime juice over it and let it sit while you prep everything else.",
      "Mix the chili powder, cumin, smoked paprika, garlic powder, salt and pepper in a small bowl.",
      "Toss the cabbages and carrots with the vinegar, honey, salt and pepper for the slaw.",
      "Stir the sour cream, lime juice, cilantro, salt and pepper together for the crema.",
      "Rub the spice mix over both sides of the fish.",
      "Heat the oil in a large skillet (cast iron is ideal) over medium-high heat.",
      "Cook the fish 2 to 4 minutes per side, until opaque and flaky.",
      "Break the fish into chunks and build tacos in warm tortillas with slaw, crema and toppings; serve with lime wedges."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "beef-broccoli-stir-fry",
    "name": "Beef & broccoli stir-fry",
    "emoji": "🥦",
    "source": "Natasha Kravchuk / Natasha's Kitchen",
    "site": "Natasha's Kitchen",
    "sourceUrl": "https://natashaskitchen.com/beef-and-broccoli-recipe/",
    "time": "30 min",
    "prep": "17 min",
    "cook": "13 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "one-pan",
      "winter"
    ],
    "ingredients": [
      {
        "qty": "1 lb",
        "item": "Flank steak, very thinly sliced into bite-sized strips",
        "shop": "Flank steak",
        "store": "Meijer"
      },
      {
        "qty": "1/4 tsp",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/4 tsp",
        "item": "Black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "2 Tbsp",
        "item": "Olive oil (or vegetable oil), divided",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 lb",
        "item": "Fresh broccoli, cut into 6 cups of florets",
        "shop": "Fresh broccoli",
        "store": "Aldi"
      },
      {
        "qty": "2 tsp",
        "item": "Sesame seeds, optional garnish",
        "shop": "Sesame seeds"
      },
      {
        "group": "Sauce",
        "qty": "1 tsp",
        "item": "Fresh ginger, grated, loosely packed",
        "shop": "Fresh ginger",
        "store": "Aldi"
      },
      {
        "group": "Sauce",
        "qty": "2 tsp",
        "item": "Garlic, grated, from 3 cloves",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "group": "Sauce",
        "qty": "1/2 cup",
        "item": "Warm low sodium beef broth or warm water",
        "shop": "Warm low sodium beef broth or warm water",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "6 Tbsp",
        "item": "Low sodium soy sauce or GF tamari",
        "shop": "Low sodium soy sauce or GF tamari",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "3 Tbsp",
        "item": "Packed light brown sugar",
        "shop": "Light brown sugar",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "1 1/2 Tbsp",
        "item": "Corn starch",
        "shop": "Corn starch",
        "pantry": true
      },
      {
        "group": "Sauce",
        "qty": "2 Tbsp",
        "item": "Sesame oil",
        "shop": "Sesame oil",
        "pantry": true
      }
    ],
    "steps": [
      "Start a pot of white rice to serve alongside.",
      "Freeze the steak about 30 minutes, then slice it thinly against the grain.",
      "Whisk the cornstarch with the soy sauce, brown sugar, sesame oil, ginger and garlic, then whisk in the warm (not boiling) broth.",
      "Heat 1 Tbsp oil in a large skillet over medium heat and cook the broccoli 4 to 5 minutes, partly covered and stirring often, until crisp-tender; set aside. (Add 2 Tbsp water before covering for softer broccoli.)",
      "Turn the heat to high, add the remaining 1 Tbsp oil, season the beef with the salt and pepper, and sear in a single layer about 2 minutes per side until cooked through.",
      "Lower the heat to medium-low, re-whisk the sauce, pour it in, and simmer 3 to 4 minutes until thick.",
      "Return the broccoli, stir to coat, loosen with 1 to 2 Tbsp water if needed, season, and serve over rice."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "chicken-fried-rice",
    "name": "Chicken fried rice",
    "emoji": "🍚",
    "source": "Jaclyn Bell / Cooking Classy",
    "site": "Cooking Classy",
    "sourceUrl": "https://www.cookingclassy.com/chicken-fried-rice/",
    "time": "25 min",
    "prep": "10 min",
    "cook": "15 min",
    "servings": "3",
    "tags": [
      "weeknight",
      "quick",
      "one-pan",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "3 cups",
        "item": "Cooked long-grain brown rice (leftover preferred; white rice also works)",
        "shop": "Cooked long-grain brown rice",
        "store": "Meijer"
      },
      {
        "qty": "3/4 lb",
        "item": "Boneless, skinless chicken breasts, diced into 3/4-inch pieces",
        "shop": "Boneless skinless chicken breasts",
        "store": "Meijer"
      },
      {
        "qty": "1 Tbsp",
        "item": "Toasted sesame oil, divided",
        "shop": "Toasted sesame oil",
        "pantry": true
      },
      {
        "qty": "1 Tbsp",
        "item": "Canola oil, divided",
        "shop": "Canola oil",
        "pantry": true
      },
      {
        "qty": "1 1/3 cups",
        "item": "Frozen peas and carrots blend",
        "shop": "Frozen peas and carrots blend",
        "store": "Meijer"
      },
      {
        "qty": "3",
        "item": "Green onions, chopped",
        "shop": "Green onions",
        "store": "Aldi"
      },
      {
        "qty": "2 cloves",
        "item": "Garlic, minced",
        "shop": "Garlic",
        "store": "Aldi"
      },
      {
        "qty": "2 large",
        "item": "Eggs",
        "shop": "Eggs",
        "store": "Meijer"
      },
      {
        "qty": "3 Tbsp",
        "item": "Low-sodium soy sauce",
        "shop": "Low-sodium soy sauce",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Salt and freshly ground black pepper",
        "shop": "Salt and black pepper",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Sriracha, for serving (optional)",
        "shop": "Sriracha",
        "pantry": true
      }
    ],
    "steps": [
      "Heat half the sesame oil and half the canola oil (1 1/2 tsp each) in a large nonstick wok or skillet over medium-high heat.",
      "Add the chicken, season lightly with salt and pepper, and cook 5 to 6 minutes until no longer pink; move to a plate.",
      "Add the rest of both oils to the pan, still over medium-high heat.",
      "Cook the peas and carrots with the green onions for 1 minute, then add the garlic and cook 1 minute more.",
      "Push the vegetables to the sides, crack the eggs into the center and scramble until just set.",
      "Add the chicken back along with the rice and soy sauce; season with salt and pepper.",
      "Toss until hot all the way through and serve, with Sriracha on the side if you like."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "pesto-pasta",
    "name": "Pesto pasta",
    "emoji": "🌿",
    "source": "Erin Clarke / Well Plated",
    "site": "Well Plated by Erin Clarke",
    "sourceUrl": "https://www.wellplated.com/pesto-pasta/",
    "time": "25 min",
    "prep": "10 min",
    "cook": "15 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "pasta",
      "vegetarian",
      "spring"
    ],
    "ingredients": [
      {
        "qty": "8 oz",
        "item": "Whole wheat spaghetti, fettuccine, or another long pasta",
        "shop": "Whole wheat spaghetti"
      },
      {
        "qty": "1 tablespoon",
        "item": "Extra-virgin olive oil",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "qty": "1 pint",
        "item": "Cherry tomatoes, halved",
        "shop": "Cherry tomatoes",
        "store": "Aldi"
      },
      {
        "qty": "½ to ⅔ cup",
        "item": "Basil pesto (homemade or store-bought)",
        "shop": "Basil pesto",
        "store": "Meijer"
      },
      {
        "qty": "1 to 2 tablespoons",
        "item": "Fresh lemon juice",
        "shop": "Lemons"
      },
      {
        "qty": "¼ teaspoon",
        "item": "Kosher salt, plus more to taste",
        "shop": "Kosher salt",
        "pantry": true
      },
      {
        "qty": "⅛ teaspoon",
        "item": "Red pepper flakes (optional)",
        "shop": "Red pepper flakes",
        "pantry": true
      },
      {
        "qty": "2 cups",
        "item": "Arugula or spinach",
        "shop": "Arugula or spinach"
      },
      {
        "qty": "2 tablespoons",
        "item": "Toasted pine nuts (optional)",
        "shop": "Toasted pine nuts",
        "store": "Meijer"
      },
      {
        "qty": "",
        "item": "Freshly grated Parmesan cheese, for serving",
        "shop": "Parmesan cheese",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Boil the pasta until al dente, saving ¾ cup of the cooking water before draining.",
      "Optional: toast the pine nuts in a dry skillet over low heat about 4 minutes, shaking often, then remove from the pan.",
      "Heat the olive oil in a large sauté pan over medium-high heat and cook the tomatoes about 4 minutes, until they start to burst.",
      "Add the drained pasta to the tomatoes.",
      "Stir in the pesto, lemon juice, salt and red pepper flakes, adding pasta water as needed to loosen.",
      "Add the arugula or spinach and stir until wilted.",
      "Top with pine nuts and Parmesan, adjust salt, and serve right away."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "baked-ziti",
    "name": "Baked ziti",
    "emoji": "🧀",
    "source": "Nagi / RecipeTin Eats",
    "site": "RecipeTin Eats",
    "sourceUrl": "https://www.recipetineats.com/baked-ziti/",
    "time": "1 hr 10 min",
    "prep": "10 min",
    "cook": "1 hr",
    "servings": "6",
    "tags": [
      "pasta",
      "comfort",
      "kid-friendly",
      "make-ahead",
      "winter"
    ],
    "ingredients": [
      {
        "qty": "10 oz (300g)",
        "item": "Ziti or penne pasta",
        "shop": "Ziti or penne pasta",
        "store": "Meijer"
      },
      {
        "qty": "1 tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "3",
        "item": "Garlic cloves, minced",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "qty": "1 small",
        "item": "Onion (brown, white, or yellow), finely chopped",
        "shop": "Onion"
      },
      {
        "qty": "1 lb (500g)",
        "item": "Ground beef or pork, or a 50/50 combination",
        "shop": "Ground beef or pork",
        "store": "Meijer"
      },
      {
        "qty": "24 oz (700g)",
        "item": "Tomato passata (pureed tomato)",
        "shop": "Tomato passata"
      },
      {
        "qty": "1/2 cup",
        "item": "Water",
        "shop": "Water",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Dried basil",
        "shop": "Dried basil",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Dried oregano",
        "shop": "Dried oregano",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Sugar",
        "shop": "Sugar",
        "pantry": true
      },
      {
        "qty": "2 tsp",
        "item": "Fennel seeds (optional)",
        "shop": "Fennel seeds"
      },
      {
        "qty": "1 tbsp",
        "item": "Paprika (plain or sweet)",
        "shop": "Paprika",
        "pantry": true
      },
      {
        "qty": "1/4 tsp",
        "item": "Cayenne pepper, or 3/4 tsp chilli flakes (adjust to taste)",
        "shop": "Cayenne pepper",
        "pantry": true
      },
      {
        "qty": "2 tsp",
        "item": "Onion powder",
        "shop": "Onion powder",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1 tsp",
        "item": "Black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1 cup",
        "item": "Ricotta (optional, creamy style)",
        "shop": "Ricotta",
        "store": "Meijer"
      },
      {
        "qty": "1 cup",
        "item": "Grated mozzarella (or another melting cheese)",
        "shop": "Mozzarella",
        "store": "Meijer"
      },
      {
        "qty": "1 cup",
        "item": "Freshly grated parmesan (optional)",
        "shop": "Parmesan",
        "store": "Meijer"
      },
      {
        "qty": "",
        "item": "Chopped parsley or basil, optional garnish",
        "shop": "Parsley or basil"
      }
    ],
    "steps": [
      "Boil the ziti 2 minutes less than the package says, drain, and return to the pot.",
      "Heat the oven to 350°F.",
      "Heat the oil in a large skillet over high heat and cook the onion and garlic about 2 minutes, until the onion is translucent.",
      "Add the ground meat and break it up; once just cooked, stir in the seasonings and cook 2 minutes.",
      "Add the passata, water, basil, oregano and sugar; bring to a simmer, then cook on low 10 minutes and season to taste.",
      "Toss the pasta with about 2 cups of the sauce.",
      "Spread the pasta in a 9x13-inch dish, dollop with ricotta, pour over the remaining sauce, and top with mozzarella and parmesan.",
      "Cover loosely with foil and bake 20 minutes, then uncover and bake 10 to 15 minutes more until golden.",
      "Garnish with parsley or basil if you like and serve."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "pancakes-sausage",
    "name": "Pancakes & sausage",
    "emoji": "🥞",
    "source": "Jennifer Segal / Once Upon a Chef",
    "site": "Once Upon a Chef",
    "sourceUrl": "https://www.onceuponachef.com/recipes/best-pancake-recipe.html",
    "time": "40 min",
    "prep": "15 min",
    "cook": "25 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "kid-friendly",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "2 cups",
        "item": "All-purpose flour, spooned into a measuring cup and leveled off",
        "shop": "All-purpose flour",
        "pantry": true
      },
      {
        "qty": "4 teaspoons",
        "item": "Baking powder",
        "shop": "Baking powder",
        "pantry": true
      },
      {
        "qty": "1/4 cup",
        "item": "Sugar",
        "shop": "Sugar",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Salt",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "2",
        "item": "Large eggs",
        "shop": "Eggs",
        "store": "Meijer"
      },
      {
        "qty": "1 1/2 cups",
        "item": "Milk, plus more if needed",
        "shop": "Milk"
      },
      {
        "qty": "4 tablespoons",
        "item": "Unsalted butter, melted and slightly cooled, plus more for cooking",
        "shop": "Unsalted butter"
      },
      {
        "qty": "",
        "item": "Vegetable oil, for cooking",
        "shop": "Vegetable oil",
        "pantry": true
      }
    ],
    "steps": [
      "Whisk the flour, baking powder, sugar and salt together in a large bowl.",
      "In a second bowl, beat the eggs and milk until fully blended.",
      "Pour the egg mixture and melted butter into the dry ingredients and whisk just until combined; thin with 1-2 Tbsp extra milk if the batter is too thick.",
      "Heat a griddle or nonstick pan over medium heat, then wipe it with a little oil and a small pat of butter.",
      "Scoop about 1/4 cup batter per pancake and cook until the underside is golden and the top is bubbly with holes.",
      "Flip and cook the second side until golden, checking after about 30 seconds and adjusting the heat as needed.",
      "Wipe the griddle with a paper towel between batches and serve right away with maple syrup."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "veggie-frittata",
    "name": "Veggie frittata",
    "emoji": "🍳",
    "source": "Jennifer Segal / Once Upon a Chef",
    "site": "Once Upon a Chef",
    "sourceUrl": "https://www.onceuponachef.com/recipes/spinach-frittata.html",
    "time": "35 min",
    "prep": "15 min",
    "cook": "20 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "vegetarian",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "2 tbsp",
        "item": "Extra-virgin olive oil",
        "shop": "Extra-virgin olive oil",
        "pantry": true
      },
      {
        "qty": "3/4 cup",
        "item": "Thinly sliced shallots (about 2-3 shallots)",
        "shop": "Shallots"
      },
      {
        "qty": "5 oz",
        "item": "Baby spinach (about 5 packed cups)",
        "shop": "Baby spinach",
        "store": "Aldi"
      },
      {
        "qty": "1/2 tsp",
        "item": "Salt, divided (1/4 tsp for the spinach, 1/4 tsp for the eggs)",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "8",
        "item": "Large eggs",
        "shop": "Eggs",
        "store": "Meijer"
      },
      {
        "qty": "1/3 cup",
        "item": "Heavy cream",
        "shop": "Heavy cream"
      },
      {
        "qty": "1/4 tsp",
        "item": "Freshly ground black pepper",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "3/4 cup",
        "item": "Shredded Cheddar cheese",
        "shop": "Cheddar cheese",
        "store": "Meijer"
      },
      {
        "qty": "1/2 cup",
        "item": "Grated Parmigiano Reggiano",
        "shop": "Parmigiano Reggiano"
      },
      {
        "qty": "1/4 cup",
        "item": "Fresh chopped basil",
        "shop": "Fresh basil"
      }
    ],
    "steps": [
      "Heat the oven to 325°F with a rack in the middle.",
      "Warm the oil in a 10-inch ovenproof skillet over medium heat and cook the shallots 3-4 minutes, stirring, until soft but not browned.",
      "Add half the spinach and cook about 1 minute to wilt, then add the rest with 1/4 tsp salt and cook 1-2 minutes more.",
      "In a large bowl, whisk the eggs, cream, pepper and the remaining 1/4 tsp salt.",
      "Stir the spinach, Cheddar, Parmigiano and basil into the eggs, then pour everything back into the skillet.",
      "Bake 20-23 minutes, until the center is set; remember the handle will be hot.",
      "Serve from the pan or slide it out onto a platter and cut into wedges."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "grilled-chicken-veggie-skewers",
    "name": "Grilled chicken & veggie skewers",
    "emoji": "🍢",
    "source": "Valentina Ablaev / Spend With Pennies",
    "site": "Spend With Pennies",
    "sourceUrl": "https://www.spendwithpennies.com/grilled-chicken-kabobs-with-vegetables/",
    "time": "55 min",
    "prep": "10 min",
    "cook": "15 min",
    "servings": "6 skewers",
    "tags": [
      "grill",
      "summer",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "4",
        "item": "Boneless skinless chicken breasts",
        "shop": "Boneless skinless chicken breasts",
        "store": "Meijer"
      },
      {
        "qty": "1/2",
        "item": "Red bell pepper",
        "shop": "Red bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "1/2",
        "item": "Green bell pepper",
        "shop": "Green bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "1/2",
        "item": "Red onion",
        "shop": "Red onion",
        "store": "Aldi"
      },
      {
        "qty": "1/2 cup",
        "item": "Ranch dressing (marinade)",
        "shop": "Ranch dressing"
      },
      {
        "qty": "3 tablespoons",
        "item": "Olive oil (marinade)",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "2 cloves",
        "item": "Garlic, minced (marinade)",
        "shop": "Garlic"
      },
      {
        "qty": "2 1/2 tablespoons",
        "item": "Fresh lemon juice, freshly squeezed (marinade)",
        "shop": "Fresh lemon juice"
      },
      {
        "qty": "3/4 teaspoon",
        "item": "Salt, or to taste (marinade)",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/4 teaspoon",
        "item": "Black pepper, or to taste (marinade)",
        "shop": "Black pepper",
        "pantry": true
      }
    ],
    "steps": [
      "If using wooden skewers, soak them in water for at least 10 minutes.",
      "Cut the chicken, peppers and onion into evenly sized bite-size pieces.",
      "Stir together the ranch, olive oil, garlic, lemon juice, salt and pepper in a bowl or zip-top bag.",
      "Toss the chicken and vegetables in the marinade and let sit at least 30 minutes (or overnight in the fridge).",
      "Thread the chicken and vegetables onto skewers, alternating pieces.",
      "Grill over medium heat 12-15 minutes, turning now and then, until the chicken reaches 165°F inside.",
      "Serve with rice, as in the family version."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "grilled-bbq-ribs",
    "name": "Grilled BBQ ribs",
    "emoji": "🍖",
    "source": "Katie Lee Biegel / Food Network",
    "site": "Food Network",
    "sourceUrl": "https://www.foodnetwork.com/recipes/katie-lee/best-barbecue-ribs-ever-3364398.html",
    "time": "3 hr 35 min",
    "prep": "1 hr 5 min",
    "cook": "2 hr 30 min",
    "servings": "6",
    "tags": [
      "grill",
      "summer",
      "comfort"
    ],
    "ingredients": [
      {
        "qty": "1/4 cup",
        "item": "Brown sugar",
        "shop": "Brown sugar",
        "pantry": true
      },
      {
        "qty": "2 tablespoons",
        "item": "Chili powder",
        "shop": "Chili powder",
        "pantry": true
      },
      {
        "qty": "",
        "item": "Kosher salt and freshly ground black pepper",
        "shop": "Kosher salt and black pepper",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Dried oregano",
        "shop": "Dried oregano",
        "pantry": true
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Cayenne pepper",
        "shop": "Cayenne pepper",
        "pantry": true
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Garlic powder",
        "shop": "Garlic powder",
        "pantry": true
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Onion powder",
        "shop": "Onion powder",
        "pantry": true
      },
      {
        "qty": "2 racks",
        "item": "Baby back ribs",
        "shop": "Baby back ribs",
        "store": "Meijer"
      },
      {
        "qty": "1 cup",
        "item": "Low-sodium chicken broth",
        "shop": "Low-sodium chicken broth",
        "pantry": true
      },
      {
        "qty": "2 tablespoons",
        "item": "Apple cider vinegar",
        "shop": "Apple cider vinegar",
        "pantry": true
      },
      {
        "qty": "1 cup",
        "item": "Barbecue sauce",
        "shop": "Barbecue sauce",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Mix the brown sugar, chili powder, 1 Tbsp salt, 1 tsp pepper, oregano, cayenne, garlic powder and onion powder.",
      "Rub the mix all over both sides of the ribs, cover and refrigerate at least 1 hour or overnight.",
      "Heat the oven to 250°F. Pour the broth and vinegar into a roasting pan, lay in the ribs and seal tightly with foil.",
      "Bake 2 hours, then move the ribs to a platter.",
      "Boil the pan juices in a saucepan, simmer until reduced by half, then stir in the barbecue sauce.",
      "Heat the grill to medium-high and grill the ribs about 5 minutes per side until browned and lightly charred.",
      "Cut between the bones, toss the ribs with the sauce in a big bowl and serve hot."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "slow-cooker-salsa-chicken",
    "name": "Slow-cooker salsa chicken",
    "emoji": "🍗",
    "source": "Gina Homolka / Skinnytaste",
    "site": "Skinnytaste",
    "sourceUrl": "https://www.skinnytaste.com/slow-cooker-salsa-chicken-with-black-beans-and-corn/",
    "time": "6 hr",
    "prep": "5 min",
    "cook": "6 hr",
    "servings": "4",
    "tags": [
      "slow-cooker",
      "weeknight",
      "kid-friendly",
      "make-ahead"
    ],
    "ingredients": [
      {
        "qty": "2 cups",
        "item": "Fresh or frozen corn",
        "shop": "Fresh or frozen corn",
        "store": "Meijer"
      },
      {
        "qty": "15 ounce can",
        "item": "Reduced sodium black beans, rinsed and drained",
        "shop": "Reduced sodium black beans",
        "store": "Meijer"
      },
      {
        "qty": "2",
        "item": "Boneless skinless chicken breasts, halved lengthwise (16 oz)",
        "shop": "Boneless skinless chicken breasts",
        "store": "Meijer"
      },
      {
        "qty": "1/2 teaspoon",
        "item": "Adobo seasoning, or salt to taste",
        "shop": "Adobo seasoning",
        "pantry": true
      },
      {
        "qty": "3/4 teaspoon",
        "item": "Ground cumin",
        "shop": "Ground cumin",
        "pantry": true
      },
      {
        "qty": "1/4 teaspoon",
        "item": "Garlic powder",
        "shop": "Garlic powder",
        "pantry": true
      },
      {
        "qty": "1 1/4 cups",
        "item": "Chunky mild salsa",
        "shop": "Chunky mild salsa",
        "store": "Meijer"
      },
      {
        "qty": "1 cup",
        "item": "Shredded cheddar, reduced fat",
        "shop": "Cheddar"
      },
      {
        "qty": "",
        "item": "Chopped cilantro, for garnish",
        "shop": "Cilantro"
      },
      {
        "qty": "",
        "item": "Optional: avocado and brown rice, for serving",
        "shop": "Avocado"
      }
    ],
    "steps": [
      "Mix the corn and black beans and spread them in the bottom of the slow cooker.",
      "Season the chicken with the adobo (or salt), cumin and garlic powder.",
      "Lay the chicken on the beans and corn and pour the salsa over the top.",
      "Cover and cook on LOW for 6 hours.",
      "Scatter the cheddar on top, cover again and cook about 5 minutes more until melted.",
      "Sprinkle with cilantro, lift the chicken and vegetables out with a slotted spoon and serve over rice."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "shepherds-pie",
    "name": "Shepherd's pie",
    "emoji": "🥧",
    "source": "Natasha Kravchuk / Natasha's Kitchen",
    "site": "Natasha's Kitchen",
    "sourceUrl": "https://natashaskitchen.com/shepherds-pie-recipe",
    "time": "1 hr 15 min",
    "prep": "30 min",
    "cook": "45 min",
    "servings": "8",
    "tags": [
      "comfort",
      "fall",
      "winter",
      "kid-friendly",
      "make-ahead"
    ],
    "ingredients": [
      {
        "qty": "2 lb",
        "item": "Russet potatoes, peeled and cut into 1-inch chunks",
        "shop": "Russet potatoes",
        "store": "Aldi"
      },
      {
        "qty": "3/4 cup",
        "item": "Heavy whipping cream, warm",
        "shop": "Heavy cream"
      },
      {
        "qty": "1/2 tsp",
        "item": "Fine sea salt",
        "shop": "Fine sea salt",
        "pantry": true
      },
      {
        "qty": "1/4 cup",
        "item": "Shredded Parmesan",
        "shop": "Parmesan"
      },
      {
        "qty": "1",
        "item": "Large egg, lightly beaten",
        "shop": "Egg"
      },
      {
        "qty": "2 Tbsp",
        "item": "Unsalted butter, melted (for brushing)",
        "shop": "Unsalted butter"
      },
      {
        "qty": "1 Tbsp",
        "item": "Chopped parsley or chives (garnish)",
        "shop": "Parsley or chives"
      },
      {
        "qty": "1 Tbsp",
        "item": "Olive oil",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1 lb",
        "item": "Lean ground beef or ground lamb",
        "shop": "Lean ground beef or ground lamb",
        "store": "Meijer"
      },
      {
        "qty": "1 1/2 tsp",
        "item": "Salt, divided",
        "shop": "Salt",
        "pantry": true
      },
      {
        "qty": "1/2 tsp",
        "item": "Black pepper, plus more to taste",
        "shop": "Black pepper",
        "pantry": true
      },
      {
        "qty": "1",
        "item": "Medium yellow onion, finely chopped (1 cup)",
        "shop": "Yellow onion",
        "store": "Aldi"
      },
      {
        "qty": "2",
        "item": "Garlic cloves, minced",
        "shop": "Garlic cloves"
      },
      {
        "qty": "2 Tbsp",
        "item": "All-purpose flour (or cornstarch)",
        "shop": "All-purpose flour",
        "pantry": true
      },
      {
        "qty": "1/2 cup",
        "item": "Dry red wine (or beef broth)",
        "shop": "Red wine"
      },
      {
        "qty": "1 cup",
        "item": "Beef or chicken broth",
        "shop": "Beef or chicken broth",
        "pantry": true
      },
      {
        "qty": "1 Tbsp",
        "item": "Tomato paste",
        "shop": "Tomato paste"
      },
      {
        "qty": "1 Tbsp",
        "item": "Worcestershire sauce",
        "shop": "Worcestershire sauce",
        "pantry": true
      },
      {
        "qty": "1 1/2 cups",
        "item": "Frozen vegetables (peas, carrots, and corn)",
        "shop": "Frozen vegetables"
      }
    ],
    "steps": [
      "Cover the potatoes with cold water, bring to a boil and cook 12-15 minutes until just tender; drain and mash in the pot.",
      "Beat in the warm cream and 1/2 tsp salt until smooth, then mix in the Parmesan and beaten egg.",
      "Heat the oven to 400°F with a rack in the center.",
      "Brown the beef in the olive oil in a large skillet over medium heat with 1 tsp salt and 1/2 tsp pepper, about 5 minutes.",
      "Add the onion for about 3 minutes, then the garlic for 1 minute, then stir in the flour for 1 minute.",
      "Pour in the wine (or broth) and scrape up the bottom, then add the broth, tomato paste and Worcestershire.",
      "Add the frozen vegetables, bring to a light boil, season with the remaining 1/2 tsp salt and 1/4 tsp pepper, then cover and simmer about 10 minutes to thicken.",
      "Spoon the filling into a deep pie dish or an 11x7 or 9x9 baking dish and spread the potatoes over it, sealing them to the edges.",
      "Drizzle with the 2 Tbsp melted butter, set on a foil-lined sheet and bake 25-30 minutes until the top starts to turn golden.",
      "Let it rest 15 minutes before serving; garnish with parsley or chives."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "coconut-curry",
    "name": "Coconut curry",
    "emoji": "🍛",
    "source": "Jeanine Donofrio / Love and Lemons",
    "site": "Love and Lemons",
    "sourceUrl": "https://loveandlemons.com/chickpea-curry",
    "time": "40 min",
    "prep": "10 min",
    "cook": "30 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "vegetarian",
      "one-pan",
      "winter"
    ],
    "ingredients": [
      {
        "qty": "2 tablespoons",
        "item": "Coconut oil",
        "shop": "Coconut oil",
        "pantry": true
      },
      {
        "qty": "1",
        "item": "Medium yellow onion, chopped",
        "shop": "Yellow onion",
        "store": "Aldi"
      },
      {
        "qty": "1 teaspoon",
        "item": "Whole cumin seeds",
        "shop": "Whole cumin seeds",
        "pantry": true
      },
      {
        "qty": "2 teaspoons",
        "item": "Curry powder",
        "shop": "Curry powder",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Garam masala",
        "shop": "Garam masala",
        "pantry": true
      },
      {
        "qty": "1 teaspoon",
        "item": "Sea salt",
        "shop": "Sea salt",
        "pantry": true
      },
      {
        "qty": "1 (14.5-ounce) can",
        "item": "Crushed tomatoes",
        "shop": "Crushed tomatoes"
      },
      {
        "qty": "1 (13.5-ounce) can",
        "item": "Full-fat coconut milk",
        "shop": "Full-fat coconut milk",
        "store": "Meijer"
      },
      {
        "qty": "2",
        "item": "Garlic cloves, grated",
        "shop": "Garlic cloves",
        "store": "Aldi"
      },
      {
        "qty": "1 teaspoon",
        "item": "Grated fresh ginger",
        "shop": "Fresh ginger",
        "store": "Aldi"
      },
      {
        "qty": "3 cups",
        "item": "Cooked chickpeas, drained and rinsed",
        "shop": "Cooked chickpeas",
        "store": "Meijer"
      },
      {
        "qty": "1/4 cup",
        "item": "Water, plus more as needed",
        "shop": "Water",
        "pantry": true
      },
      {
        "qty": "1 tablespoon",
        "item": "Fresh lime juice",
        "shop": "Limes"
      },
      {
        "qty": "4 cups",
        "item": "Fresh spinach",
        "shop": "Fresh spinach",
        "store": "Aldi"
      },
      {
        "qty": "",
        "item": "Chopped fresh cilantro, for garnish",
        "shop": "Fresh cilantro"
      },
      {
        "qty": "",
        "item": "Cooked rice and naan bread, for serving",
        "shop": "Naan bread"
      }
    ],
    "steps": [
      "Melt the coconut oil in a large skillet over medium heat and cook the onion about 8 minutes, stirring now and then, until soft.",
      "Add the cumin seeds, curry powder, garam masala and salt and stir for 1 minute until fragrant.",
      "Stir in the crushed tomatoes, coconut milk, garlic, ginger and chickpeas.",
      "Simmer 20-25 minutes, stirring occasionally, until thickened, adding water as needed to keep it saucy.",
      "Take the pan off the heat and stir in the lime juice and spinach until the spinach wilts.",
      "Taste for salt, top with cilantro and serve with rice and/or naan."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  },
  {
    "id": "quesadillas",
    "name": "Quesadillas",
    "emoji": "🫓",
    "source": "Holly Nilsson / Spend With Pennies",
    "site": "Spend With Pennies",
    "sourceUrl": "https://www.spendwithpennies.com/chicken-quesadillas/",
    "time": "30 min",
    "prep": "20 min",
    "cook": "15 min",
    "servings": "4",
    "tags": [
      "weeknight",
      "quick",
      "kid-friendly"
    ],
    "ingredients": [
      {
        "qty": "4",
        "item": "Large flour tortillas",
        "shop": "Flour tortillas",
        "store": "Meijer"
      },
      {
        "qty": "1 tablespoon",
        "item": "Olive oil, plus extra as needed",
        "shop": "Olive oil",
        "pantry": true
      },
      {
        "qty": "1",
        "item": "Small bell pepper (red or green)",
        "shop": "Bell pepper",
        "store": "Aldi"
      },
      {
        "qty": "1/3 cup",
        "item": "Finely diced onion",
        "shop": "Onion",
        "store": "Aldi"
      },
      {
        "qty": "1 1/2 cups",
        "item": "Cooked shredded or chopped chicken",
        "shop": "Cooked chicken",
        "store": "Meijer"
      },
      {
        "qty": "1 ounce",
        "item": "Taco seasoning (1 packet), or fajita seasoning",
        "shop": "Taco seasoning",
        "pantry": true
      },
      {
        "qty": "2 cups",
        "item": "Shredded Monterey Jack or Mexican cheese blend",
        "shop": "Monterey Jack or Mexican cheese blend",
        "store": "Meijer"
      }
    ],
    "steps": [
      "Heat 1 Tbsp oil over medium-high heat and cook the onion 2-3 minutes until soft, then add the bell pepper for another 2-3 minutes.",
      "Add the chicken, seasoning and 1/4 cup water and simmer 3-4 minutes until the liquid mostly cooks off.",
      "Spread 1/2 cup cheese and a quarter of the chicken mixture over half of each tortilla, then fold it over.",
      "Brush the outside of each quesadilla lightly with olive oil.",
      "Cook in a nonstick pan or on a griddle over medium-low heat 3-4 minutes per side, until golden and the cheese melts.",
      "Let cool 2-3 minutes, then cut each into 3 wedges and serve with sour cream and salsa.",
      "For a crowd: oil both sides, lay on a rimmed baking sheet and bake at 400°F for 8-12 minutes."
    ],
    "notes": "",
    "fav": false,
    "at": SEED_AT,
    "sourced": SOURCED_AT
  }
];

/* Fingerprints of the September seed recipes (the home-written versions).
   A recipe on the family's server that still matches its fingerprint was
   never edited, so Recipes.upgradeSeeds() can swap in the sourced version
   above. One that was edited keeps the family's own words. */
const SEED_RECIPE_PRINTS = {
  "cashew-chicken": "2ns6y2.lu",
  "bbq-chicken": "1mq7j6c.fj",
  "spaghetti": "15xrx52.ex",
  "burgers": "yvtkjz.m6",
  "ramen": "1e9r3v1.ih",
  "sausage-pasta": "1hfkfoc.g5",
  "pizza-night": "5lotcb.n9",
  "tomato-butter-pasta": "11jf3jg.fw",
  "lemon-garlic-chicken": "1l5mgac.lw",
  "sheet-pan-chicken-potatoes": "1vyaad6.lz",
  "sheet-pan-gnocchi": "p4nyqq.i2",
  "chicken-tacos": "11vpgd7.i8",
  "shrimp-greens-pasta": "sq6kgs.kp",
  "skillet-chicken-pot-pie": "2bti6x.l3",
  "flank-steak-corn-salad": "11iijvh.i9",
  "slow-cooker-pot-roast": "1kbh8d6.i0",
  "chili": "1yrdhgh.gr",
  "sheet-pan-sausage-veggies": "1058nk6.hj",
  "sheet-pan-salmon-asparagus": "zv4ris.fk",
  "chicken-wild-rice-soup": "1vn03v3.hm",
  "tomato-soup-grilled-cheese": "njo7e3.hb",
  "fish-tacos": "10xjnq7.id",
  "beef-broccoli-stir-fry": "1vvgnvq.j5",
  "chicken-fried-rice": "9e2sit.hq",
  "pesto-pasta": "1j6pkac.cw",
  "baked-ziti": "gogzg0.gi",
  "pancakes-sausage": "1tj1kn6.ha",
  "veggie-frittata": "v9cf84.gl",
  "grilled-chicken-veggie-skewers": "v22cw9.i3",
  "grilled-bbq-ribs": "14ku0t.er",
  "slow-cooker-salsa-chicken": "1u2upec.he",
  "shepherds-pie": "1q1a2j8.ic",
  "coconut-curry": "164m08n.gg",
  "quesadillas": "191t436.i6"
};
