import { AppBar, Toolbar, Button, Box, Badge, IconButton, Typography } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useUser } from "../contexts/UserContext";
import { useCategories } from "../hooks/useCategories";
import logo from "../assets/fusion-logo.png";

export default function Navbar() {
  const { carrito } = useCart();
  const { usuario, logout } = useUser();
  const { categories } = useCategories();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Categoría seleccionada (solo cuenta si estamos en /productos)
  const enProductos = location.pathname === "/productos";
  const categoriaActiva = enProductos ? searchParams.get("categoria") : null;

  // Cantidad total de productos en el carrito (sumando cantidades, no solo items distintos)
  const cantidadCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  function handleLogout() {
    logout();
    navigate("/"); // al cerrar sesión volvemos al Home
  }

  return (
    <AppBar position="static" component="header">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        {/* Logo de la tienda, siempre lleva al Home */}
        <Box
          component={Link}
          to="/"
          aria-label="Fusión, ir al inicio"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <Box
            component="img"
            src={logo}
            alt="Fusión"
            sx={{ height: 52, width: 52, objectFit: "contain" }}
          />
        </Box>

        {/* Navegación principal */}
        <Box
          component="nav"
          aria-label="Navegación principal"
          sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}
        >
          <Button color="inherit" component={Link} to="/productos">
            Productos
          </Button>
          <Button color="inherit" component={Link} to="/contacto">
            Contacto
          </Button>

          {usuario ? (
            <>
              <Typography variant="body2" sx={{ px: 1 }}>
                Hola, {usuario.name}
              </Typography>
              <Button color="inherit" component={Link} to="/perfil">
                Perfil
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                Cerrar sesión
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                Iniciar sesión
              </Button>
              <Button color="inherit" component={Link} to="/registro">
                Registrarme
              </Button>
            </>
          )}

          <IconButton
            color="inherit"
            component={Link}
            to="/carrito"
            aria-label={`Ir al carrito, ${cantidadCarrito} productos`}
          >
          <Badge badgeContent={cantidadCarrito} color="error">
            <span>Carrito</span>
          </Badge>
          </IconButton>
        </Box>
      </Toolbar>

      {/* Barra de categorías: la seleccionada se resalta */}
      <Toolbar
        variant="dense"
        component="nav"
        aria-label="Categorías"
        sx={{ bgcolor: "rgba(255,255,255,0.08)", gap: 1, overflowX: "auto" }}
      >
        <Button
          color="inherit"
          size="small"
          component={Link}
          to="/productos"
          aria-current={enProductos && !categoriaActiva ? "page" : undefined}
          sx={{
            bgcolor: enProductos && !categoriaActiva ? "rgba(255,255,255,0.25)" : "transparent",
            textDecoration: enProductos && !categoriaActiva ? "underline" : "none",
          }}
        >
          Todas
        </Button>
        {categories.map((cat) => {
          const activa = categoriaActiva === cat.slug;
          return (
            <Button
              key={cat.id}
              color="inherit"
              size="small"
              component={Link}
              to={`/productos?categoria=${cat.slug}`}
              aria-current={activa ? "page" : undefined}
              sx={{
                whiteSpace: "nowrap",
                bgcolor: activa ? "rgba(255,255,255,0.25)" : "transparent",
                textDecoration: activa ? "underline" : "none",
              }}
            >
              {cat.name}
            </Button>
          );
        })}
      </Toolbar>
    </AppBar>
  );
}