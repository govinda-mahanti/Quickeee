import { Box } from "@mui/material";
import PixelSprite from "./PixelArt";

// Twinkling pixel stars. Positions are percentages of the parent (which must be position: relative).
export default function Sparkles({ points, size = 3 }) {
  return (
    <>
      {points.map(([left, top, delay = 0, scale = 1], index) => (
        <Box
          key={index}
          aria-hidden
          sx={{
            position: "absolute",
            left: `${left}%`,
            top: `${top}%`,
            pointerEvents: "none",
            animation: `px-twinkle ${2.2 + (index % 3) * 0.7}s ease-in-out ${delay}s infinite`,
          }}
        >
          <PixelSprite name="sparkle" size={size * scale} />
        </Box>
      ))}
    </>
  );
}
