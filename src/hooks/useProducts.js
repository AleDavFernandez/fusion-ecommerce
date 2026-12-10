import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

// Hook reutilizable para traer productos, con filtros opcionales
export function useProducts({ title, categoryId, offset, limit } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Contador que sirve para forzar un nuevo pedido (botón "Reintentar")
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts({ title, categoryId, offset, limit });
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
    // Se vuelve a ejecutar cada vez que cambia un filtro o se pide reintentar
  }, [title, categoryId, offset, limit, intento]);

  function reintentar() {
    setIntento((n) => n + 1);
  }

  return { products, loading, error, reintentar };
}