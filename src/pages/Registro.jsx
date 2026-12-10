import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, TextField, Button, Typography, Alert, Box } from "@mui/material";
import { useUser } from "../contexts/UserContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Registro() {
  const { registro } = useUser();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [loading, setLoading] = useState(false);

  function validar() {
    const nuevos = {};
    if (!nombre.trim()) nuevos.nombre = "Ingresá tu nombre (no puede quedar vacío)";
    if (!EMAIL_REGEX.test(email.trim())) nuevos.email = "Ingresá un email válido (ej: nombre@mail.com)";
    if (!password.trim()) nuevos.password = "Ingresá una contraseña";
    else if (password.length < 4) nuevos.password = "La contraseña debe tener al menos 4 caracteres";
    if (confirmPassword !== password) nuevos.confirmPassword = "Las contraseñas no coinciden";
    return nuevos;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nuevos = validar();
    setErrores(nuevos);
    setErrorGeneral("");
    if (Object.keys(nuevos).length > 0) return;

    try {
      setLoading(true);
      await registro({ name: nombre.trim(), email: email.trim(), password });
      // tras registrarse, lo mandamos a loguearse con un mensaje de éxito
      navigate("/login", { state: { registrado: true } });
    } catch {
      setErrorGeneral("No se pudo registrar. Probá con otro email o intentá más tarde.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Crear cuenta
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Nombre"
          autoComplete="name"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          error={Boolean(errores.nombre)}
          helperText={errores.nombre}
        />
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
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(errores.password)}
          helperText={errores.password}
        />
        <TextField
          label="Confirmar contraseña"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={Boolean(errores.confirmPassword)}
          helperText={errores.confirmPassword}
        />

        {errorGeneral && <Alert severity="error">{errorGeneral}</Alert>}

        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? "Registrando..." : "Crear cuenta"}
        </Button>

        <Typography variant="body2">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </Typography>
      </Box>
    </Container>
  );
}