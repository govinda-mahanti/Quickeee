import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import { tokens } from "../theme";
import PixelSprite from "./PixelArt";
import catCorner from "../assets/cat-corner.webp";

// Pixel brick pattern drawn with gradients.
const bricks = {
  backgroundColor: "#B9704A",
  backgroundImage: `
    linear-gradient(${tokens.ink} 3px, transparent 3px),
    linear-gradient(90deg, ${tokens.ink} 3px, transparent 3px),
    linear-gradient(90deg, transparent 0 28px, ${tokens.ink} 28px 31px, transparent 31px)
  `,
  backgroundSize: "62px 24px, 62px 24px, 62px 48px",
  backgroundPosition: "0 0, 0 0, 0 12px",
};

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 10, position: "relative" }}>
      {/* Sleeping cat */}
      <Box sx={{ maxWidth: 1280, mx: "auto", px: 3, display: "flex", justifyContent: "flex-end" }}>
        <Box sx={{ position: "relative", mb: -0.5, mr: { xs: 0, md: 4 } }}>
          <Box
            component="img"
            src={catCorner}
            alt="A cat sleeping next to shopping bags"
            sx={{
              display: "block",
              width: { xs: 190, md: 250 },
              height: { xs: 104, md: 136 },
              objectFit: "cover",
              borderRadius: "16px 16px 0 0",
              border: `3px solid ${tokens.ink}`,
              borderBottom: 0,
            }}
          />
          {[0, 1, 2].map((index) => (
            <Typography
              key={index}
              aria-hidden
              sx={{
                position: "absolute",
                top: 18,
                left: "30%",
                fontFamily: '"Pixelify Sans"',
                fontWeight: 700,
                fontSize: "1.3rem",
                color: tokens.ink,
                textShadow: `2px 2px 0 ${tokens.paper}`,
                opacity: 0,
                animation: `px-zzz 3.6s ease-out ${index * 1.2}s infinite`,
              }}
            >
              z
            </Typography>
          ))}
        </Box>
      </Box>

      <Box sx={{ height: 26, borderTop: `3px solid ${tokens.ink}`, ...bricks }} />

      <Box sx={{ background: tokens.navy, color: "#F5EBD5", py: 4, px: 3 }}>
        <Box
          sx={{
            maxWidth: 1280,
            mx: "auto",
            display: "flex",
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <PixelSprite name="bag" size={3} />
            <Box>
              <Typography sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 700, fontSize: "1.4rem", lineHeight: 1 }}>
                Quickeee
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.75, fontWeight: 600, mt: 0.5 }}>
                © {new Date().getFullYear()} Quickeee. All rights reserved.
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.75, fontWeight: 600, mt: 0.5 }}>
                Made
                with ❤️ by Govinda Mahanti
              </Typography>
            </Box>
          </Box>

          <Box component="nav" aria-label="Footer" sx={{ display: "flex", gap: 3, fontWeight: 800 }}>
            {[
              ["Shop", "/#shop"],
              ["Offers", "/coupons"],
              ["Your bag", "/bag"],
            ].map(([label, to]) => (
              <Box
                key={label}
                component={RouterLink}
                to={to}
                sx={{ color: "inherit", textDecoration: "none", "&:hover": { color: tokens.orange } }}
              >
                {label}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
