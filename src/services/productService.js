import api from "./api";

// Obtener productos con búsqueda, categoría y paginación
export async function getProducts({
  title,
  categoryId,
  offset = 0,
  limit = 12,
} = {}) {
  let url = "/products";

  if (categoryId) {
    url = `/products/category/${encodeURIComponent(categoryId)}`;
  } else if (title) {
    url = "/products/search";
  }

  const params = { limit, skip: offset };

  if (title && !categoryId) {
    params.q = title;
  }

  const response = await api.get(url, { params });
  return response.data.products;
}

// Obtener un producto por ID
export async function getProductById(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}