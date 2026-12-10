import { fetchApi } from "./api";

// Trae productos, permite filtrar por título y por categoría, y paginar
export async function getProducts({ title, categoryId, offset, limit } = {}) {
  const params = new URLSearchParams();
  if (title) params.append("title", title);
  if (categoryId) params.append("categoryId", categoryId);
  if (offset !== undefined) params.append("offset", offset);
  if (limit !== undefined) params.append("limit", limit);

  return fetchApi(`/products?${params.toString()}`, "Error al obtener productos");
}

// Trae el detalle de un producto puntual por id
export async function getProductById(id) {
  return fetchApi(`/products/${id}`, "Producto no encontrado");
}