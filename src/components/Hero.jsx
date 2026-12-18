import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import { tokens } from "../theme";
import PixelSprite from "./PixelArt";
import Sparkles from "./Sparkles";
import heroScene from "../assets/hero-scene.webp";

const outline = (size, color) =>
  [
    [size, 0], [-size, 0], [0, size], [0, -size],
    [size, size], [-size, -size], [size, -size], [-size, size],
  ]
    .map(([x, y]) => `${x}px ${y}px 0 ${color}`)
    .join(", ");

// Letters drop in one by one, like a title screen.
function DropLetters({ text, delay = 0 }) {
  return (
    <>
      {[...text].map((char, index) => (
        <motion.span
          key={index}
          aria-hidden
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 14, delay: delay + index * 0.045 }}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </>
  );
}

function OfferWindow() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 3 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.9 }}
    >
      <Box
        sx={{
          animation: "px-bob 3.4s ease-in-out infinite",
          background: tokens.paper,
          border: `3px solid ${tokens.ink}`,
          borderRadius: 2,
          boxShadow: `5px 5px 0 ${tokens.ink}`,
          overflow: "hidden",
          minWidth: { xs: 130, md: 170 },
        }}
      >
        <Box sx={{ display: "flex", gap: 0.5, p: 0.75, background: tokens.sky, borderBottom: `3px solid ${tokens.ink}` }}>
          {[tokens.orange, tokens.paper, tokens.red].map((color) => (
            <Box key={color} sx={{ width: 8, height: 8, background: color, border: `1.5px solid ${tokens.ink}` }} />
          ))}
        </Box>
        <Box sx={{ px: 2, py: 1.25, textAlign: "center" }}>
          <Typography sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 600, fontSize: { xs: "1rem", md: "1.2rem" }, lineHeight: 1 }}>
            Up to
          </Typography>
          <Typography
            sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 700, fontSize: { xs: "1.7rem", md: "2.2rem" }, color: tokens.red, lineHeight: 1.1 }}
          >
            70% OFF
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
}

export default function Hero() {
  // Mouse position drives a gentle parallax on the artwork and the offer window.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18 });

  const imageX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const imageY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const badgeX = useTransform(smoothX, [-1, 1], [18, -18]);
  const badgeY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <Box
      component="section"
      aria-labelledby="hero-title"
      onMouseMove={handleMove}
      onMouseLeave={resetPointer}
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: { md: 560 },
        borderRadius: 5,
        border: `4px solid ${tokens.ink}`,
        boxShadow: `8px 8px 0 ${tokens.ink}`,
        overflow: "hidden",
        background: tokens.cream,
      }}
    >
      {/* Artwork */}
      <Box
        sx={{
          position: { xs: "relative", md: "absolute" },
          inset: { md: 0 },
          order: { xs: 2, md: 0 },
          height: { xs: 300, sm: 380, md: "auto" },
          borderTop: { xs: `4px solid ${tokens.ink}`, md: 0 },
          overflow: "hidden",
        }}
      >
        <motion.img
          src={heroScene}
          alt="A pixel-art boy in headphones sits on a wall with a sleeping cat and shopping bags, overlooking a city with floating castles."
          fetchPriority="high"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "72% 40%",
            x: imageX,
            y: imageY,
          }}
        />

        {/* Fade into cream behind the text on wide screens */}
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            inset: 0,
            background: `linear-gradient(90deg, ${tokens.cream} 0%, ${tokens.cream}F0 30%, ${tokens.cream}99 46%, transparent 66%)`,
          }}
        />

        <Sparkles
          points={[
            [58, 10, 0, 1.2],
            [93, 40, 0.6],
            [48, 36, 1.1],
            [80, 8, 1.6, 0.8],
            [66, 64, 0.3, 0.8],
          ]}
          size={4}
        />

        <Box sx={{ position: "absolute", top: "7%", zIndex: 2, left: { xs: "4%", md: "auto" }, right: { md: "4%" } }}>
          <motion.div style={{ x: badgeX, y: badgeY }}>
            <OfferWindow />
          </motion.div>
        </Box>
      </Box>

      {/* Copy */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 3, sm: 5, md: 7 },
          py: { xs: 4, md: 6 },
          maxWidth: { md: 640 },
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          style={{ display: "inline-block" }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 1.75,
              py: 0.5,
              mb: 2,
              border: `2px solid ${tokens.ink}`,
              borderRadius: 3,
              background: tokens.paper,
              boxShadow: `0 3px 0 ${tokens.ink}`,
              fontWeight: 800,
              fontSize: ".9rem",
            }}
          >
            <PixelSprite name="sparkle" size={2} />
            Shop smarter, live better
            <PixelSprite name="sparkle" size={2} />
          </Box>
        </motion.div>

        <Typography
          id="hero-title"
          component="h1"
          aria-label="Level up your shopping!"
          sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 700, color: tokens.navy }}
        >
          <Box component="span" sx={{ display: "block", fontSize: { xs: "2.6rem", sm: "3.6rem", md: "4.2rem" }, lineHeight: 1.05 }}>
            <DropLetters text="Level Up Your" />
          </Box>
          <Box
            component="span"
            sx={{
              display: "block",
              fontSize: { xs: "3.5rem", sm: "5rem", md: "6rem" },
              lineHeight: 1.05,
              color: tokens.orange,
              textShadow: `${outline(3, tokens.ink)}, 0 7px 0 ${tokens.ink}`,
              pb: 1,
            }}
          >
            <DropLetters text="Shopping!" delay={0.55} />
          </Box>
        </Typography>

        <Typography
          component={motion.p}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          sx={{ mt: 1.5, fontSize: { xs: "1.05rem", md: "1.2rem" }, fontWeight: 700, maxWidth: 420, color: tokens.ink }}
        >
          Discover amazing products with unbeatable deals.
        </Typography>

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.4 }}
          sx={{ mt: 3.5, display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}
        >
          <Box sx={{ position: "relative" }}>
            <Button
              variant="contained"
              size="large"
              component={RouterLink}
              to="/#shop"
              endIcon={<ArrowForwardRounded />}
              sx={{ px: 4, fontSize: "1.15rem" }}
            >
              Shop now
            </Button>
            {/* A pixel cursor that "clicks" the button now and then */}
            <Box
              aria-hidden
              sx={{
                position: "absolute",
                right: -22,
                bottom: -18,
                pointerEvents: "none",
                animation: "px-click 3.6s ease-in-out 2s infinite",
                display: { xs: "none", sm: "block" },
              }}
            >
              <PixelSprite name="cursor" size={3} />
            </Box>
          </Box>

          <Button variant="outlined" size="large" component={RouterLink} to="/coupons">
            See offers
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
