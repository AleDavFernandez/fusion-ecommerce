import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Container,
  Grid,
  TextField,
  MenuItem,
  Alert,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  InputAdornment,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { useProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";
import ProductCard from "../components/ProductCard";
import Cargando from "../components/Cargando";

const POR_PAGINA = 12;

export default function Productos() {
  // La categoría y la página viven en la URL (?categoria=2&pagina=3),
  // así los links del Navbar pueden filtrar y el paginado se puede compartir
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaId = searchParams.get("categoria") || "";
  const pagina = Math.max(1, Number(searchParams.get("pagina")) || 1);

  const [busqueda, setBusqueda] = useState("");
  const [busquedaFinal, setBusquedaFinal] = useState("");

  const { categories } = useCategories();
  const categoriaActual = categories.find((c) => String(c.id) === categoriaId);

  // Espera 400ms desde la última tecla antes de buscar (evita un pedido por letra)
  useEffect(() => {
    const timer = setTimeout(() => setBusquedaFinal(busqueda.trim()), 400);
    return () => clearTimeout(timer); // limpia el timer si el usuario sigue escribiendo
  }, [busqueda]);

  // Pedimos un producto de más: si llega, sabemos que existe una página siguiente
  const { products, loading, error, reintentar } = useProducts({
    title: busquedaFinal,
    categoryId: categoriaId || undefined,
    offset: (pagina - 1) * POR_PAGINA,
    limit: POR_PAGINA + 1,
  });

  const productosVisibles = products.slice(0, POR_PAGINA);
  const hayPaginaSiguiente = products.length > POR_PAGINA;
  const sinResultados = !loading && !error && productosVisibles.length === 0;

  // Actualiza los parámetros de la URL; un valor vacío (null) borra el parámetro
  function actualizarParams(cambios) {
    const nuevos = new URLSearchParams(searchParams);
    Object.entries(cambios).forEach(([clave, valor]) => {
      if (valor) nuevos.set(clave, valor);
      else nuevos.delete(clave);
    });
    setSearchParams(nuevos);
  }

  function handleBusqueda(e) {
    setBusqueda(e.target.value);
    actualizarParams({ pagina: null }); // al buscar volvemos a la página 1
  }

  function borrarBusqueda() {
    setBusqueda("");
    setBusquedaFinal(""); // sin esperar el debounce
    actualizarParams({ pagina: null });
  }

  function handleCategoria(e) {
    actualizarParams({ categoria: e.target.value, pagina: null });
  }

  function irAPagina(nueva) {
    actualizarParams({ pagina: nueva > 1 ? String(nueva) : null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Quita todos los filtros y vuelve a ver todos los productos
  function limpiarFiltros() {
    setBusqueda("");
    setBusquedaFinal("");
    setSearchParams({});
  }

  function mensajeVacio() {
    if (pagina > 1) return "No hay productos en esta página.";
    if (busquedaFinal) return "No encontramos productos que coincidan con tu búsqueda.";
    if (categoriaId) return "Esta categoría todavía no tiene productos.";
    return "No hay productos disponibles por el momento.";
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Productos
      </Typography>

      {/* Buscador y filtro */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Buscar por nombre"
            value={busqueda}
            onChange={handleBusqueda}
            InputProps={{
              endAdornment: busqueda ? (
                <InputAdornment position="end">
                  <IconButton aria-label="Borrar búsqueda" onClick={borrarBusqueda} edge="end">
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ) : null,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            select
            label="Categoría"
            // Hasta que carguen las categorías dejamos el valor vacío para evitar warnings de MUI
            value={categories.length ? categoriaId : ""}
            onChange={handleCategoria}
          >
            <MenuItem value="">Todas</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={String(cat.id)}>
                {cat.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      {/* Estado actual de los filtros */}
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center", mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Mostrando: {categoriaActual ? categoriaActual.name : "todas las categorías"}
          {busquedaFinal ? ` · búsqueda "${busquedaFinal}"` : ""}
        </Typography>
        {categoriaId && (
          <Chip
            size="small"
            label={`Categoría: ${categoriaActual?.name ?? categoriaId}`}
            onDelete={() => actualizarParams({ categoria: null, pagina: null })}
          />
        )}
        {(categoriaId || busqueda) && (
          <Button size="small" onClick={limpiarFiltros}>
            Ver todos los productos
          </Button>
        )}
      </Box>

      {/* Estados de carga / error / vacío */}
      {loading && <Cargando mensaje="Cargando productos..." />}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={reintentar}>
              Reintentar
            </Button>
          }
        >
          No se pudieron cargar los productos. {error}
        </Alert>
      )}

      {sinResultados && (
        <Alert
          severity="info"
          action={
            pagina > 1 ? (
              <Button color="inherit" size="small" onClick={() => irAPagina(1)}>
                Ir a la primera página
              </Button>
            ) : undefined
          }
        >
          {mensajeVacio()}
        </Alert>
      )}

      {/* Grid de productos (no se muestra mientras carga, para no mezclar resultados viejos) */}
      {!loading && (
        <Grid container spacing={3}>
          {productosVisibles.map((producto) => (
            <Grid item xs={12} sm={6} md={3} key={producto.id}>
              <ProductCard producto={producto} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Paginado: solo si hay más de una página */}
      {(pagina > 1 || hayPaginaSiguiente) && (
        <Box
          component="nav"
          aria-label="Paginación"
          sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2, mt: 4 }}
        >
          <Button
            variant="outlined"
            disabled={pagina === 1 || loading}
            onClick={() => irAPagina(pagina - 1)}
          >
            Anterior
          </Button>
          <Typography>Página {pagina}</Typography>
          <Button
            variant="outlined"
            disabled={!hayPaginaSiguiente || loading}
            onClick={() => irAPagina(pagina + 1)}
          >
            Siguiente
          </Button>
        </Box>
      )}
    </Container>
  );
}