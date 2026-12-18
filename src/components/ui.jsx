import { Box, Paper, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { tokens } from "../theme";
import PixelSprite from "./PixelArt";

// A card with an ink outline and a hard offset shadow (the "pixel panel" look).
const Panel = styled(Paper)(({ theme }) => ({
  background: theme.palette.background.paper,
  border: `3px solid ${tokens.ink}`,
  borderRadius: 16,
  boxShadow: `6px 6px 0 ${tokens.tan}`,
  overflow: "hidden",
}));

export function PixelPanel(props) {
  return <Panel {...props} />;
}

// Page title with a sprite and optional supporting line.
export function PageHeading({ title, subtitle, sprite = "sparkle", children }) {
  return (
    <Box sx={{ mb: { xs: 3, md: 4 } }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
        <PixelSprite name={sprite} size={5} />
        <Typography component="h1" variant="h3" sx={{ fontSize: { xs: "2rem", md: "2.75rem" } }}>
          {title}
        </Typography>
        {children}
      </Box>
      {subtitle && (
        <Typography color="text.secondary" sx={{ mt: 1, fontWeight: 600 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}

// Pixel-style section title used on the home page.
export function SectionTitle({ id, sprite = "sparkle", title, caption, action }) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 2, mb: 2.5 }}>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <PixelSprite name={sprite} size={4} />
          <Typography id={id} component="h2" variant="h4" sx={{ fontSize: { xs: "1.5rem", md: "1.9rem" } }}>
            {title}
          </Typography>
        </Box>
        {caption && (
          <Typography color="text.secondary" sx={{ fontWeight: 600, mt: 0.5, ml: 0.5 }}>
            {caption}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  );
}
