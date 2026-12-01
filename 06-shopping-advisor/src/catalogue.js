import { products } from "./data.js";

const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, " ");
const CATEGORY_ALIASES = { laptops: "laptop", accessory: "accessories" };

const withAvailability = (product) => ({ ...product, available: product.stock > 0 });

/** "16GB" -> 16. Products without RAM information return null. */
export function ramInGB(product) {
  const match = /^(\d+)\s*GB$/i.exec(product.ram ?? "");
  return match ? Number(match[1]) : null;
}

/** An exact name wins; otherwise every word of the query must appear in the name. */
function findByName(productName) {
  const wanted = normalize(productName);
  if (!wanted) return [];
  const exact = products.filter((p) => normalize(p.name) === wanted);
  if (exact.length > 0) return exact;
  const words = wanted.split(" ");
  return products.filter((p) => words.every((word) => normalize(p.name).includes(word)));
}

export function searchProduct(productName) {
  const matches = findByName(productName).map(withAvailability);
  return { found: matches.length > 0, currency: "INR", products: matches };
}

export function filterProducts({ category, maxPrice, minRamGB }) {
  const normalized = normalize(category);
  const wanted = CATEGORY_ALIASES[normalized] ?? normalized;
  const matches = products.filter(
    (p) =>
      p.category === wanted &&
      (maxPrice === undefined || p.price <= maxPrice) &&
      (minRamGB === undefined || (ramInGB(p) ?? 0) >= minRamGB),
  );
  return {
    currency: "INR",
    availableCategories: [...new Set(products.map((p) => p.category))],
    products: matches.map(withAvailability),
  };
}

export function checkStock(productName) {
  const matches = findByName(productName);
  return {
    found: matches.length > 0,
    products: matches.map(({ name, stock }) => ({ name, stock, available: stock > 0 })),
  };
}

/** Bonus: combined price of selected products, checked against stock and budget. */
export function calculateTotal({ items, budget }) {
  const quantities = new Map();
  const problems = [];
  for (const { productName, quantity } of items) {
    const matches = findByName(productName);
    if (matches.length !== 1) {
      problems.push(`"${productName}" ${matches.length ? "is ambiguous" : "was not found"}`);
      continue;
    }
    quantities.set(matches[0], (quantities.get(matches[0]) ?? 0) + quantity);
  }

  const lines = [...quantities].map(([product, quantity]) => {
    if (quantity > product.stock) {
      problems.push(`${product.name}: requested ${quantity}, in stock ${product.stock}`);
    }
    return { name: product.name, unitPrice: product.price, quantity, lineTotal: product.price * quantity };
  });

  // No total for an incomplete selection, so a partial sum cannot be mistaken for the full price.
  if (lines.length === 0 || problems.some((p) => p.startsWith('"'))) {
    return { complete: false, problems };
  }
  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  return {
    complete: true,
    currency: "INR",
    lines,
    total,
    purchasable: problems.length === 0,
    problems,
    ...(budget === undefined
      ? {}
      : { budget, withinBudget: total <= budget, remaining: budget - total }),
  };
}
