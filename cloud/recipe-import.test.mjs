import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  assertPublicHttp,
  extractRecipe,
  importRecipe,
  isoDuration,
  parseBing,
  pinterestOutbound,
} from "./recipe-import.mjs";

test("iso durations, including the year-month form some sites emit", () => {
  assert.equal(isoDuration("PT45M"), "45 min");
  assert.equal(isoDuration("PT1H30M"), "1 hr 30 min");
  assert.equal(isoDuration("PT2H"), "2 hr");
  assert.equal(isoDuration("P0Y0M0DT1H55M0.000S"), "1 hr 55 min");
  assert.equal(isoDuration("P0Y0M0DT0H20M0.000S"), "20 min");
  assert.equal(isoDuration("nope"), "");
});

test("JSON-LD recipe, including an array and a graph", () => {
  const html = `<!doctype html><html><head>
    <meta property="og:site_name" content="Example Kitchen">
    <script type="application/ld+json">[
      {"@context":"https://schema.org","@type":"WebSite","name":"Example"},
      {"@context":"https://schema.org","@type":"Recipe",
        "name":"Lemon Chicken",
        "image":["https://example.com/chicken.jpg"],
        "author":{"@type":"Person","name":"Ina Garten"},
        "publisher":{"@type":"Organization","name":"Example Kitchen"},
        "prepTime":"P0Y0M0DT0H20M0.000S",
        "cookTime":"PT1H35M",
        "totalTime":"PT1H55M",
        "recipeYield":"3 to 4 servings",
        "recipeIngredient":["1 chicken","2 lemons","Salt"],
        "recipeInstructions":[
          {"@type":"HowToStep","text":"Heat the oven to 425°F."},
          {"@type":"HowToStep","text":"Roast until the juices run clear."}
        ],
        "keywords":"chicken, roast"
      }
    ]</script></head><body></body></html>`;
  const r = extractRecipe(html, "https://example.com/lemon-chicken");
  assert.equal(r.found, true);
  assert.equal(r.name, "Lemon Chicken");
  assert.equal(r.source, "Ina Garten");
  assert.equal(r.siteName, "Example Kitchen");
  assert.equal(r.image, "https://example.com/chicken.jpg");
  assert.equal(r.prepTime, "20 min");
  assert.equal(r.cookTime, "1 hr 35 min");
  assert.equal(r.time, "1 hr 55 min");
  assert.equal(r.servings, "3 to 4");
  assert.equal(r.ingredients.length, 3);
  assert.equal(r.steps.length, 2);
  assert.equal(r.sourceUrl, "https://example.com/lemon-chicken");
});

test("a graph that only has a website still keeps the link and the title", () => {
  const html = `<html><head>
    <title>Not a recipe</title>
    <meta property="og:title" content="A story about dinner">
    <meta property="og:site_name" content="Some Blog">
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"Some Blog"}]}</script>
    </head><body><p>No recipe here.</p></body></html>`;
  const r = extractRecipe(html, "https://blog.example/story");
  assert.equal(r.found, false);
  assert.equal(r.name, "A story about dinner");
  assert.equal(r.siteName, "Some Blog");
  assert.match(r.note, /didn't publish a recipe/);
  assert.equal(r.sourceUrl, "https://blog.example/story");
});

test("WordPress recipe markup fills in when there is no JSON-LD", () => {
  const html = `<div class="wprm-recipe-container">
    <h2 class="wprm-recipe-name">Sheet Pan Shrimp</h2>
    <ul>
      <li class="wprm-recipe-ingredient">
        <span class="wprm-recipe-ingredient-amount">1</span>
        <span class="wprm-recipe-ingredient-unit">lb</span>
        <span class="wprm-recipe-ingredient-name">shrimp</span>
      </li>
      <li class="wprm-recipe-ingredient">
        <span class="wprm-recipe-ingredient-amount">3</span>
        <span class="wprm-recipe-ingredient-unit">tbsp</span>
        <span class="wprm-recipe-ingredient-name">butter</span>
      </li>
    </ul>
    <div class="wprm-recipe-instruction-text">Toss the shrimp with butter.</div>
    <div class="wprm-recipe-instruction-text">Roast until pink.</div>
    </div>`;
  const r = extractRecipe(html, "https://example.com/shrimp");
  assert.equal(r.found, true);
  assert.equal(r.name, "Sheet Pan Shrimp");
  assert.equal(r.ingredients[0], "1 lb shrimp");
  assert.equal(r.steps.length, 2);
});

test("headings are a last resort", () => {
  const html = `<article>
    <h2>Ingredients</h2>
    <ul><li>2 cups rice</li><li>1 onion</li></ul>
    <h2>Instructions</h2>
    <ol><li>Rinse the rice.</li><li>Simmer with the onion for 15 minutes.</li></ol>
    </article>`;
  const r = extractRecipe(html, "https://example.com/rice");
  assert.equal(r.found, true);
  assert.deepEqual(r.ingredients, ["2 cups rice", "1 onion"]);
  assert.equal(r.steps.length, 2);
});

test("a pin page yields the blog it points at", () => {
  const html = `<html><script>{"link":"https:\\/\\/www.example.com\\/best-pasta","id":"1"}</script></html>`;
  assert.equal(pinterestOutbound(html), "https://www.example.com/best-pasta");
  assert.equal(pinterestOutbound(`<meta property="og:see_also" content="https://pinterest.com/pin/1">`), "");
});

test("bing result urls decode out of the redirect", () => {
  const target = "https://www.onceuponachef.com/recipes/cashew-chicken.html";
  const b64 = Buffer.from(target).toString("base64").replace(/=+$/, "");
  const html =
    '<li class="b_algo"><a href="https://www.bing.com/ck/a?&amp;u=a1' +
    b64 +
    '&amp;ntb=1"><h2>Cashew chicken</h2></a></li>';
  assert.deepEqual(parseBing(html), [target]);
});

test("private and non-web links are refused", () => {
  assert.throws(() => assertPublicHttp("http://127.0.0.1/secret"), /public web page/);
  assert.throws(() => assertPublicHttp("http://169.254.169.254/"), /public web page/);
  assert.throws(() => assertPublicHttp("http://10.1.2.3/"), /public web page/);
  assert.throws(() => assertPublicHttp("http://192.168.1.20/hub"), /public web page/);
  assert.throws(() => assertPublicHttp("file:///etc/passwd"), /web link/);
  assert.equal(assertPublicHttp("https://example.com/a"), "https://example.com/a");
});

test("import refuses a local address before any fetch", async () => {
  await assert.rejects(importRecipe("http://localhost:8080/api/hub"), /public web page/);
});

test("the cook-view amount scaler matches these cases", () => {
  const src = readFileSync(new URL("../hub/src/js/30-recipes.js", import.meta.url), "utf8");
  const m = src.match(/\/\* scale:start \*\/([\s\S]*?)\/\* scale:end \*\//);
  assert.ok(m, "scaler block missing from 30-recipes.js");
  const api = new Function(m[1] + "\nreturn { scaleQuantity, firstNumber };")();
  assert.equal(api.scaleQuantity("1/2 cup", 2), "1 cup");
  assert.equal(api.scaleQuantity("1 1/2 lb", 2), "3 lb");
  assert.equal(api.scaleQuantity("2 tbsp", 0.5), "1 tbsp");
  assert.equal(api.scaleQuantity("to taste", 2), "to taste");
  assert.equal(api.scaleQuantity("1-2 cloves", 2), "2-4 cloves");
  assert.equal(api.scaleQuantity("1½ cups", 2), "3 cups");
  assert.equal(api.scaleQuantity("1/2 cup", 1.25), "5/8 cup");
  assert.equal(api.firstNumber("3 to 4 servings"), 3);
  assert.equal(api.firstNumber("Serves 6"), 6);
  assert.equal(api.firstNumber(""), 0);
});
