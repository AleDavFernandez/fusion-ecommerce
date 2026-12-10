export const API_URL = "https://api.escuelajs.co/api/v1";

// Helper para hacer GET a la API con manejo de errores unificado
export async function fetchApi(path, mensajeError) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`);
  } catch {
    // fetch solo lanza error acá cuando no hay conexión con el servidor
    throw new Error(
      "No se pudo conectar con el servidor. Revisá tu conexión e intentá de nuevo."
    );
  }
  if (!response.ok) throw new Error(mensajeError);
  return response.json();
}