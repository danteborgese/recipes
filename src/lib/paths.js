export function sitePath(path = "") {
  const base = import.meta.env.BASE_URL || "/";
  if (!path) return base;
  return `${base}${String(path).replace(/^\//, "")}`;
}
