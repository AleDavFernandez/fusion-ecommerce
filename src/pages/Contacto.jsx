import { useState } from "react";
import { Container, TextField, Button, Typography, Alert, Box } from "@mui/material";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORM_VACIO = { nombre: "", email: "", asunto: "", mensaje: "" };

export default function Contacto() {
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // al escribir en un campo, le sacamos su error y ocultamos el "enviado" anterior
    setErrores((prev) => ({ ...prev, [name]: undefined }));
    setEnviado(false);
  }

  function validar() {
    const nuevos = {};
    if (!form.nombre.trim()) nuevos.nombre = "Ingresá tu nombre";
    if (!EMAIL_REGEX.test(form.email.trim())) nuevos.email = "Ingresá un email válido (ej: nombre@mail.com)";
    if (!form.asunto.trim()) nuevos.asunto = "Ingresá el asunto de tu consulta";
    if (!form.mensaje.trim()) nuevos.mensaje = "Escribí tu mensaje";
    else if (form.mensaje.trim().length < 10) nuevos.mensaje = "El mensaje debe tener al menos 10 caracteres";
    return nuevos;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    // No hay backend para contacto, así que simulamos el envío
    setEnviado(true);
    setForm(FORM_VACIO);
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Contacto
      </Typography>

      {enviado && (
        <Alert severity="success" sx={{ mb: 2 }}>
          ¡Mensaje enviado con éxito! Te responderemos a la brevedad.
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Nombre"
          name="nombre"
          autoComplete="name"
          value={form.nombre}
          onChange={handleChange}
          error={Boolean(errores.nombre)}
          helperText={errores.nombre}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={Boolean(errores.email)}
          helperText={errores.email}
        />
        <TextField
          label="Asunto"
          name="asunto"
          value={form.asunto}
          onChange={handleChange}
          error={Boolean(errores.asunto)}
          helperText={errores.asunto}
        />
        <TextField
          label="Mensaje"
          name="mensaje"
          value={form.mensaje}
          onChange={handleChange}
          multiline
          rows={4}
          error={Boolean(errores.mensaje)}
          helperText={errores.mensaje}
        />

        <Button type="submit" variant="contained">
          Enviar mensaje
        </Button>
      </Box>
    </Container>
  );
}