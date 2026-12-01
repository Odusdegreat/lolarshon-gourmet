export function normalizeBlogSlug(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const slug = value.trim().replace(/^\/blog\//, "");
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
}
