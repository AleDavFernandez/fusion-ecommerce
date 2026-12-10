import { useMemo } from "react";
import { Container, Typography, Button, Grid, Box, Alert } from "@mui/material";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Cargando from "../components/Cargando";
import logo from "../assets/fusion-logo.png";

// Mezcla una lista al azar (algoritmo Fisher-Yates)
function mezclar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function Home() {
  // Traemos un lote grande y elegimos 8 al azar del lote
  const { products, loading, error, reintentar } = useProducts({ offset: 0, limit: 50 });

  // useMemo evita volver a mezclar en cada render: solo se mezcla cuando llegan los productos
  const destacados = useMemo(() => mezclar(products).slice(0, 8), [products]);

  return (
    <>
      {/* Header / bienvenida */}
      <Box sx={{ bgcolor: "primary.main", color: "white", py: 6, textAlign: "center" }}>
        <Container>
          <Box
            component="img"
            src={logo}
            alt="Fusión"
            sx={{ height: { xs: 160, md: 200 }, width: "auto", mb: 2 }}
          />
          <Typography variant="h6" sx={{ mb: 3 }}>
            Todo lo que buscás, en un solo lugar
          </Typography>
          <Button
            component={Link}
            to="/productos"
            variant="contained"
            color="secondary"
            size="large"
          >
            Ver productos
          </Button>
        </Container>
      </Box>

      {/* Sección destacada */}
      <Container sx={{ py: 5 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Productos destacados
        </Typography>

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

        {!loading && !error && destacados.length === 0 && (
          <Alert severity="info">Por el momento no hay productos para mostrar.</Alert>
        )}

        {!loading && (
          <Grid container spacing={3}>
            {destacados.map((producto) => (
              <Grid item xs={12} sm={6} md={3} key={producto.id}>
                <ProductCard producto={producto} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
}