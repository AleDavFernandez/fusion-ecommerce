import { useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Button,
  Alert,
  Snackbar,
  TextField,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { parseImage } from "../utils/parseImage";

export default function Carrito() {
  const { carrito, eliminarProducto, vaciarCarrito, actualizarCantidad, total } = useCart();
  const [aviso, setAviso] = useState("");

  function handleEliminar(item) {
    eliminarProducto(item.id);
    setAviso(`"${item.title}" se quitó del carrito`);
  }

  function handleVaciar() {
    vaciarCarrito();
    setAviso("Carrito vaciado");
  }

  const snackbar = (
    <Snackbar
      open={Boolean(aviso)}
      autoHideDuration={3000}
      onClose={() => setAviso("")}
      message={aviso}
    />
  );

  if (carrito.length === 0) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Carrito
        </Typography>
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" component={Link} to="/productos">
              Ver productos
            </Button>
          }
        >
          Tu carrito está vacío.
        </Alert>
        {snackbar}
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Carrito
      </Typography>

      {/* overflowX: en pantallas chicas la tabla se desplaza en vez de romper el diseño */}
      <Box sx={{ overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Producto</TableCell>
              <TableCell align="center">Cantidad</TableCell>
              <TableCell align="right">Precio</TableCell>
              <TableCell align="right">Subtotal</TableCell>
              <TableCell align="center">Quitar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {carrito.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <img
                      src={parseImage(item.images?.[0])}
                      alt={item.title}
                      style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 4 }}
                    />
                    <Link to={`/producto/${item.id}`}>{item.title}</Link>
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <TextField
                    type="number"
                    size="small"
                    value={item.cantidad}
                    onChange={(e) => actualizarCantidad(item.id, Math.floor(Number(e.target.value)))}
                    sx={{ width: 80 }}
                    inputProps={{ min: 1, "aria-label": `Cantidad de ${item.title}` }}
                  />
                </TableCell>
                <TableCell align="right">${item.price}</TableCell>
                <TableCell align="right">${(item.price * item.cantidad).toFixed(2)}</TableCell>
                <TableCell align="center">
                  <IconButton
                    color="error"
                    aria-label={`Quitar ${item.title} del carrito`}
                    onClick={() => handleEliminar(item)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mt: 3,
        }}
      >
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button component={Link} to="/productos" variant="outlined">
            Seguir comprando
          </Button>
          <Button variant="outlined" color="error" onClick={handleVaciar}>
            Vaciar carrito
          </Button>
        </Box>

        <Typography variant="h5">Total: ${total.toFixed(2)}</Typography>
      </Box>

      {snackbar}
    </Container>
  );
}