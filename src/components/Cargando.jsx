import { Box, CircularProgress, Typography } from "@mui/material";

// Indicador de carga reutilizable: spinner + mensaje
export default function Cargando({ mensaje = "Cargando..." }) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, py: 6 }}
    >
      <CircularProgress />
      <Typography color="text.secondary">{mensaje}</Typography>
    </Box>
  );
}