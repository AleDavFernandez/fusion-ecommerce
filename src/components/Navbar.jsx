import { AppBar, Toolbar, Button, Box, Badge, IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/esm/ShoppingCart";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useUser } from "../contexts/UserContext";
import { useCategories } from "../hooks/useCategories";
import logo from "../assets/fusion-logo.png";

export default function Navbar() {
  const { carrito } = useCart();
  const { usuario, logout } = useUser();
  const { categories } = useCategories();

  // Cantidad total de productos en el carrito (sumando cantidades, no solo items distintos)
  const cantidadCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        {/* Logo de la tienda, siempre lleva al Home */}
        <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center" }}>
          <Box
            component="img"
            src={logo}
            alt="Fusión"
            sx={{ height: 52, width: 52, objectFit: "contain" }}
          />
        </Box>

        {/* Navegación principal */}
        <Box sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}>
          <Button color="inherit" component={Link} to="/productos">
            Productos
          </Button>
          <Button color="inherit" component={Link} to="/contacto">
            Contacto
          </Button>

          {usuario ? (
            <>
              <Button color="inherit" component={Link} to="/perfil">
                Perfil
              </Button>
              <Button color="inherit" onClick={logout}>
                Salir
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
              <Button color="inherit" component={Link} to="/registro">
                Registrarme
              </Button>
            </>
          )}

          <IconButton color="inherit" component={Link} to="/carrito">
            <Badge badgeContent={cantidadCarrito} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>

      {/* Barra de categorías: cada botón lleva a /productos filtrado por esa categoría */}
      <Toolbar
        variant="dense"
        sx={{ bgcolor: "rgba(255,255,255,0.08)", gap: 1, overflowX: "auto" }}
      >
        <Button color="inherit" size="small" component={Link} to="/productos">
          Todas
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            color="inherit"
            size="small"
            component={Link}
            to={`/productos?categoria=${cat.id}`}
            sx={{ whiteSpace: "nowrap" }}
          >
            {cat.name}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
}