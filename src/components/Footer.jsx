import { Box, Container, Typography, Link as MuiLink } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "grey.900", color: "white", py: 4, mt: 6 }}>
      <Container>
        <Typography variant="h6">Fusion</Typography>
        <Typography variant="body2">Email: contacto@fusion.com</Typography>
        <Typography variant="body2">Teléfono: +54 11 1234-5678</Typography>
        <Typography variant="body2">Dirección: Av. Siempreviva 742, Posadas, Misiones</Typography>

        {/* Links reales a las redes (antes apuntaban a "#") */}
        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <MuiLink href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" color="inherit">
            Instagram
          </MuiLink>
          <MuiLink href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" color="inherit">
            Facebook
          </MuiLink>
          <MuiLink href="https://twitter.com" target="_blank" rel="noopener noreferrer" color="inherit">
            Twitter
          </MuiLink>
        </Box>

        <Typography variant="body2" sx={{ mt: 2 }}>
          © {new Date().getFullYear()} Fusion. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
}