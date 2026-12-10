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
    // Si el usuario cambia el filtro antes de que llegue la respuesta anterior,
    // ignoramos esa respuesta vieja (evita mostrar resultados desactualizados)
    let cancelado = false;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProducts({ title, categoryId, offset, limit });
        if (!cancelado) setProducts(data);
      } catch (err) {
        if (!cancelado) {
          setProducts([]); // no dejamos productos viejos visibles si hubo error
          setError(err.message);
        }
      } finally {
        if (!cancelado) setLoading(false);
      }
    }

    fetchProducts();
    return () => {
      cancelado = true;
    };
    // Se vuelve a ejecutar cada vez que cambia un filtro o se pide reintentar
  }, [title, categoryId, offset, limit, intento]);

  function reintentar() {
    setIntento((n) => n + 1);
  }

  return { products, loading, error, reintentar };
}