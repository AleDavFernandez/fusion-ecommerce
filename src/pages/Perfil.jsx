import { Container, Typography, Alert, Paper, Box, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { useCart } from "../contexts/CartContext";
import Cargando from "../components/Cargando";

export default function Perfil() {
  const { usuario, logout, cargandoSesion } = useUser();
  const { carrito } = useCart();
  const navigate = useNavigate();

  // Mientras se recupera la sesión guardada no mostramos "no hay usuario" por error
  if (cargandoSesion) {
    return (
      <Container sx={{ py: 4 }}>
        <Cargando mensaje="Cargando perfil..." />
      </Container>
    );
  }

  // Si no hay usuario logueado, mostramos el mensaje correspondiente y cortamos acá
  if (!usuario) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert
          severity="warning"
          action={
            <Button color="inherit" size="small" component={Link} to="/login">
              Iniciar sesión
            </Button>
          }
        >
          No hay ningún usuario logueado. Iniciá sesión para ver tu perfil.
        </Alert>
      </Container>
    );
  }

  const cantidadProductos = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Hola, {usuario.name}
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Nombre
          </Typography>
          <Typography variant="body1">{usuario.name}</Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Email
          </Typography>
          <Typography variant="body1">{usuario.email}</Typography>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Productos en el carrito
          </Typography>
          <Typography variant="body1">{cantidadProductos}</Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button component={Link} to="/carrito" variant="outlined">
            Ver carrito
          </Button>
          <Button component={Link} to="/productos" variant="outlined">
            Seguir comprando
          </Button>
          <Button variant="contained" color="error" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}