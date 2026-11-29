import test from "node:test";
import assert from "node:assert/strict";
import { formatIngredient } from "./scale.js";

const stock = [
  { amount: 2, name: "onions, halved", one: "onion, halved", whole: true },
  { amount: 3.5, name: "celery stalks, roughly chopped", whole: true },
  { amount: 3.5, name: "carrots, roughly chopped", whole: true },
];

const soup = [
  { amount: 1.5, unit: "sticks", unitOne: "stick", name: "butter" },
  { amount: 2, name: "onions, diced", one: "onion, diced", whole: true },
  { amount: 12, name: "carrots, chopped", whole: true },
  { amount: 10, name: "celery stalks, chopped", whole: true },
  { amount: 6, name: "cloves garlic, minced", whole: true },
  {
    amount: 1.5,
    unit: "tablespoons",
    unitOne: "tablespoon",
    name: "chopped Calabrian chilis in oil",
  },
  { amount: 2, name: "chicken bouillon cubes", one: "chicken bouillon cube", whole: true },
  { amount: 2, unit: "bags", unitOne: "bag", name: "frozen peas", whole: true },
  { amount: 0.25, unit: "cup", name: "lemon juice" },
  { amount: 1, unit: "bunch", name: "fresh parsley, chopped", whole: true },
];

function at(items, pounds) {
  return items.map((item) => formatIngredient(item, pounds / 20));
}

test("20 lb base quantities match the written recipe", () => {
  assert.deepEqual(at(stock, 20), [
    "2 onions, halved",
    "3½ celery stalks, roughly chopped",
    "3½ carrots, roughly chopped",
  ]);
  assert.deepEqual(at(soup, 20), [
    "1½ sticks butter",
    "2 onions, diced",
    "12 carrots, chopped",
    "10 celery stalks, chopped",
    "6 cloves garlic, minced",
    "1½ tablespoons chopped Calabrian chilis in oil",
    "2 chicken bouillon cubes",
    "2 bags frozen peas",
    "¼ cup lemon juice",
    "1 bunch fresh parsley, chopped",
  ]);
});

test("10 lb halves the base and keeps kitchen fractions", () => {
  assert.deepEqual(at(stock, 10), [
    "1 onion, halved",
    "2 celery stalks, roughly chopped",
    "2 carrots, roughly chopped",
  ]);
  assert.deepEqual(at(soup, 10), [
    "¾ stick butter",
    "1 onion, diced",
    "6 carrots, chopped",
    "5 celery stalks, chopped",
    "3 cloves garlic, minced",
    "¾ tablespoon chopped Calabrian chilis in oil",
    "1 chicken bouillon cube",
    "1 bag frozen peas",
    "⅛ cup lemon juice",
    "½ bunch fresh parsley, chopped",
  ]);
});

test("30 lb scales up by half", () => {
  assert.deepEqual(at(stock, 30), [
    "3 onions, halved",
    "5½ celery stalks, roughly chopped",
    "5½ carrots, roughly chopped",
  ]);
  assert.deepEqual(at(soup, 30), [
    "2¼ sticks butter",
    "3 onions, diced",
    "18 carrots, chopped",
    "15 celery stalks, chopped",
    "9 cloves garlic, minced",
    "2¼ tablespoons chopped Calabrian chilis in oil",
    "3 chicken bouillon cubes",
    "3 bags frozen peas",
    "⅓ cup lemon juice",
    "1½ bunch fresh parsley, chopped",
  ]);
});
