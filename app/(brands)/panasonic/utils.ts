import { brandCategories } from "@/app/brandCategories";
import { iProduct } from "@/app/lib/models/Product";

export function groupProductsByCategory({
  products,
}: {
  products: iProduct[];
}): Array<{ category: string; label: string; items: iProduct[] }> {
  // 1. Convert the labels array into a lookup Map for O(1) speed
  const labelMap = new Map<string, string>();
  brandCategories.panasonic.forEach((item) => {
    labelMap.set(item.category, item.label);
  });

  // 2. Group products by category using a temporary Map
  const groupMap = new Map<
    string,
    { category: string; label: string; items: iProduct[] }
  >();

  products.forEach((product) => {
    const catKey = product.category;

    // If we haven't seen this category group yet, initialize it
    if (!groupMap.has(catKey)) {
      groupMap.set(catKey, {
        category: catKey,
        // Fallback to the raw category key if a matching label isn't found
        label: labelMap.get(catKey) || catKey,
        items: [],
      });
    }

    // Push the current product into its respective group
    groupMap.get(catKey)!.items.push(product);
  });

  // 3. Convert the map values directly back into your requested array format
  return Array.from(groupMap.values());
}
