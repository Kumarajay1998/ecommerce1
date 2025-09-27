export const API_URL = "https://fakestoreapi.com/products";

export async function fetchProducts() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  return res.json();
}

export async function fetchProductsByCategory(category) {
  const res = await fetch(
    `${API_URL}/category/${encodeURIComponent(category)}`
  );
  return res.json();
}
