import { hasApiBaseUrl, httpRequest } from "./httpClient";

/**
 * Expected backend response shape:
 * {
 *   categories: string[],
 *   itemsByCategory: Record<string, { name: string, tag?: string, image?: string }[]>,
 *   servingOptions: string[]
 * }
 */
export async function fetchCateringCatalog() {
  if (!hasApiBaseUrl()) return null;
  try {
    const data = await httpRequest("/api/catering/catalog");
    return data || null;
  } catch {
    return null;
  }
}

/**
 * Payload is intentionally generic so backend can evolve without UI rewrite.
 */
export async function addCateringItemToCart(payload) {
  if (!hasApiBaseUrl()) {
    return { ok: true, mocked: true };
  }
  return httpRequest("/api/catering/cart/add", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
