import { useState } from "react";
import { useNavigate, useLocation, Link, Navigate } from "react-router-dom";
import { Container, TextField, Button, Typography, Alert, Box } from "@mui/material";
import { useUser } from "../contexts/UserContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login, usuario } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [loading, setLoading] = useState(false);

  // Si ya hay sesión iniciada no tiene sentido mostrar el login
  if (usuario) return <Navigate to="/perfil" replace />;

  function validar() {
    const nuevos = {};
    if (!EMAIL_REGEX.test(email.trim())) nuevos.email = "Ingresá un email válido (ej: nombre@mail.com)";
    if (!password.trim()) nuevos.password = "Ingresá tu contraseña";
    return nuevos;
  }

  async function handleSubmit(e) {
    e.preventDefault(); // evita que el form recargue la página
    const nuevos = validar();
    setErrores(nuevos);
    setErrorGeneral("");
    if (Object.keys(nuevos).length > 0) return;

    try {
      setLoading(true);
      await login(email.trim(), password);
      navigate("/perfil"); // si el login sale bien, redirige
    } catch (err) {
      setErrorGeneral(
        err.message === "Credenciales inválidas"
          ? "Email o contraseña incorrectos"
          : "No se pudo iniciar sesión. Revisá tu conexión e intentá de nuevo."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Iniciar sesión
      </Typography>

      {/* Mensaje que llega desde el registro exitoso */}
      {location.state?.registrado && (
        <Alert severity="success" sx={{ mb: 2 }}>
          ¡Cuenta creada con éxito! Ahora podés iniciar sesión.
        </Alert>
      )}

      {/* Dato útil: la API de prueba acepta este usuario siempre */}
      <Alert severity="info" sx={{ mb: 2 }}>
        Podés probar con: john@mail.com / changeme
      </Alert>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={Boolean(errores.email)}
          helperText={errores.email}
        />
        <TextField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(errores.password)}
          helperText={errores.password}
        />

        {errorGeneral && <Alert severity="error">{errorGeneral}</Alert>}

        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? "Ingresando..." : "Iniciar sesión"}
        </Button>

        <Typography variant="body2">
          ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
        </Typography>
      </Box>
    </Container>
  );
}