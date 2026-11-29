// Quantity scaling for recipes that follow a base turkey weight.
// Whole ingredients round to the nearest half. Everything else is shown
// as a kitchen fraction. Matches the 10 / 20 / 30 lb behavior of the
// original soup page, with singular wording at 1 and below.

const FRACTIONS = [
  [0.2, "⅛"],
  [0.3, "¼"],
  [0.4, "⅓"],
  [0.6, "½"],
  [0.7, "⅔"],
  [0.8, "¾"],
  [1, "⅞"],
];

export function formatAmount(value, whole) {
  const number = Number(value);
  if (whole) {
    const rounded = Math.round(number * 2) / 2;
    if (rounded === 0.5) return "½";
    if (rounded === Math.floor(rounded)) return String(rounded);
    return rounded.toFixed(1).replace(".5", "½").replace(".0", "");
  }

  if (number < 1) {
    for (const [limit, glyph] of FRACTIONS) {
      if (number < limit) return glyph;
    }
  }

  const wholePart = Math.floor(number);
  const remainder = number - wholePart;
  if (remainder < 0.1) return String(wholePart);
  if (remainder < 0.2) return `${wholePart}⅛`;
  if (remainder < 0.3) return `${wholePart}¼`;
  if (remainder < 0.4) return `${wholePart}⅓`;
  if (remainder < 0.6) return `${wholePart}½`;
  if (remainder < 0.7) return `${wholePart}⅔`;
  if (remainder < 0.8) return `${wholePart}¾`;
  return String(wholePart + 1);
}

export function scaledNumber(amount, factor, whole) {
  const value = Number(amount) * factor;
  return whole ? Math.round(value * 2) / 2 : value;
}

export function formatIngredient(item, factor) {
  if (item == null || item.amount == null || item.amount === "") {
    return typeof item === "string" ? item : item?.text || "";
  }

  const whole = item.whole === true || item.whole === "true";
  const numeric = scaledNumber(item.amount, factor, whole);
  const amount = formatAmount(Number(item.amount) * factor, whole);
  const singular = numeric <= 1 + 1e-9;
  const unit = singular && item.unitOne ? item.unitOne : item.unit;
  const name = singular && item.one ? item.one : item.name;
  return unit ? `${amount} ${unit} ${name}` : `${amount} ${name}`;
}
