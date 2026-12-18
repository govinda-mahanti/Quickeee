import { Box, Typography } from "@mui/material";
import { tokens } from "../theme";
import PixelSprite from "./PixelArt";
import { coupons } from "../data/products";

const messages = [
  "Free delivery above ₹999",
  ...coupons.slice(0, 3).map((coupon) => `${coupon.title}: use ${coupon.code}`),
  "New drops every week",
];

function Row({ hidden }) {
  return (
    <Box aria-hidden={hidden || undefined} sx={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 3, pr: 3 }}>
      {messages.map((message) => (
        <Box key={message} sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 600, fontSize: "1.1rem", whiteSpace: "nowrap", color: tokens.paper }}
          >
            {message}
          </Typography>
          <PixelSprite name="sparkle" size={3} />
        </Box>
      ))}
    </Box>
  );
}

// A looping ticker of offers. Pauses on hover.
export default function Marquee() {
  return (
    <Box
      sx={{
        mt: 4,
        py: 1.25,
        background: tokens.navy,
        border: `3px solid ${tokens.ink}`,
        borderRadius: 3,
        overflow: "hidden",
        "&:hover .marquee-track": { animationPlayState: "paused" },
      }}
    >
      <Box className="marquee-track" sx={{ display: "flex", width: "max-content", animation: "px-marquee 32s linear infinite" }}>
        <Row />
        <Row hidden />
      </Box>
    </Box>
  );
}
