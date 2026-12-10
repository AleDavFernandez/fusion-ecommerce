import { fetchApi } from "./api";

export async function getCategories() {
  return fetchApi("/categories", "Error al obtener categorías");
}