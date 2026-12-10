import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Alert,
  Snackbar,
  Breadcrumbs,
  Box,
} from "@mui/material";
import { getProductById } from "../services/productService";
import { useCart } from "../contexts/CartContext";
import { parseImage } from "../utils/parseImage";
import Cargando from "../components/Cargando";

export default function DetalleProducto() {
  const { id } = useParams(); // parámetro dinámico de la ruta /producto/:id
  const { agregarProducto } = useCart();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    async function fetchDetalle() {
      try {
        setLoading(true);
        setError(null);
        setProducto(null);
        const data = await getProductById(id);
        setProducto(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDetalle();
    // Se vuelve a pedir el producto cada vez que cambia el id en la URL
    // (por ejemplo si navegás de /producto/3 a /producto/7)
  }, [id]);

  function handleAgregar() {
    agregarProducto(producto, 1);
    setAgregado(true);
  }

  if (loading) {
    return (
      <Container sx={{ py: 4 }}>
        <Cargando mensaje="Cargando producto..." />
      </Container>
    );
  }

  if (error || !producto) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || "El producto solicitado no existe."}
        </Alert>
        <Button component={Link} to="/productos" variant="contained">
          Volver a productos
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      {/* Ruta actual + forma fácil de volver al listado */}
      <Breadcrumbs aria-label="Ruta de navegación" sx={{ mb: 2 }}>
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Typography color="text.primary">{producto.title}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <img
            src={parseImage(producto.images?.[0])}
            alt={producto.title}
            style={{ width: "100%", borderRadius: 8 }}
            onError={(e) => {
              e.target.src = "https://placehold.co/400x400?text=Sin+imagen";
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {producto.title}
          </Typography>

          {producto.category && (
            <Chip
              label={`Categoría: ${producto.category.name}`}
              component={Link}
              to={`/productos?categoria=${producto.category.slug}`}
              clickable
              sx={{ mb: 2 }}
            />
          )}

          <Typography variant="h5" color="primary" fontWeight="bold" gutterBottom>
            ${producto.price}
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            {producto.description}
          </Typography>

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button variant="contained" color="secondary" size="large" onClick={handleAgregar}>
              Agregar al carrito
            </Button>
            <Button component={Link} to="/productos" variant="outlined" size="large">
              Volver a productos
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Confirmación + opción de seguir comprando o ir al carrito */}
      <Snackbar
        open={agregado}
        autoHideDuration={5000}
        onClose={() => setAgregado(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setAgregado(false)}
          action={
            <>
              <Button color="inherit" size="small" component={Link} to="/productos">
                Seguir comprando
              </Button>
              <Button color="inherit" size="small" component={Link} to="/carrito">
                Ir al carrito
              </Button>
            </>
          }
        >
          Producto agregado al carrito
        </Alert>
      </Snackbar>
    </Container>
  );
}