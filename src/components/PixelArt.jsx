import { Box } from "@mui/material";

// Tiny hand-drawn sprites. Each string is one row of pixels; letters map to palette colors.
const PALETTE = {
  k: "#2A2235", // ink outline
  r: "#D8413A",
  o: "#F9A93B",
  y: "#FFD34D",
  w: "#FFF7E6",
  b: "#4C74B8",
  d: "#3C3550",
  s: "#E8D5AE",
  g: "#5E9B3E",
};

const SPRITES = {
  bag: [
    "....kkkk....",
    "...k....k...",
    "...k....k...",
    ".kkkkkkkkkk.",
    "krrrrrrrrrrk",
    "krrrrrrrrrrk",
    "krrrryyrrrrk",
    "krrryyyyrrrk",
    "krrrryyrrrrk",
    "krrrrrrrrrrk",
    "krrrrrrrrrrk",
    ".kkkkkkkkkk.",
  ],
  shoe: [
    "................",
    "......kkk.......",
    ".....kwwwk......",
    "....kwwwwkkk....",
    "....kwrwwwwwkk..",
    "...kwwrwwwwwwwk.",
    "..kwwwrrwwwwwwk.",
    ".kwwwwwwwwwwwwk.",
    ".kkkkkkkkkkkkkk.",
    ".kssssssssssssk.",
    "..kkkkkkkkkkkk..",
  ],
  tee: [
    ".kkk......kkk.",
    "kooookkkkooook",
    "kooooooooooook",
    ".kooooooooook.",
    "..kooooooook..",
    "..kooooooook..",
    "..kooooooook..",
    "..kooooooook..",
    "..kkkkkkkkkk..",
  ],
  watch: [
    "...kddddk...",
    "...kddddk...",
    "..kkkkkkkk..",
    ".kbbbbbbbbk.",
    ".kbwwwwwwbk.",
    ".kbwwkwwwbk.",
    ".kbwwkkwwbk.",
    ".kbwwwwwwbk.",
    ".kbbbbbbbbk.",
    "..kkkkkkkk..",
    "...kddddk...",
    "...kddddk...",
  ],
  sparkle: [
    "...y...",
    "...y...",
    "..yyy..",
    "yyyyyyy",
    "..yyy..",
    "...y...",
    "...y...",
  ],
  heart: [
    ".kk.kk.",
    "krrkrrk",
    "krrrrrk",
    ".krrrk.",
    "..krk..",
    "...k...",
  ],
  coin: [
    "..kkkk..",
    ".kyyyyk.",
    "kyyoyyyk",
    "kyooooyk",
    "kyyoyyyk",
    "kyyyyyyk",
    ".kyyyyk.",
    "..kkkk..",
  ],
  cursor: [
    "k...........",
    "kk..........",
    "kwk.........",
    "kwwk........",
    "kwwwk.......",
    "kwwwwk......",
    "kwwwwwk.....",
    "kwwwwwwk....",
    "kwwwwwwwk...",
    "kwwwwwwwwk..",
    "kwwwwwkkkkk.",
    "kwwkwwk.....",
    "kwk.kwwk....",
    "kk..kwwk....",
    "k....kwwk...",
    ".....kwwk...",
    "......kk....",
  ],
};

export default function PixelSprite({ name, size = 4, sx, title, palette }) {
  const rows = SPRITES[name];
  if (!rows) return null;

  const colors = { ...PALETTE, ...palette };
  const width = Math.max(...rows.map((row) => row.length));
  const height = rows.length;

  return (
    <Box
      component="svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      sx={{ width: width * size, height: height * size, display: "block", flexShrink: 0, ...sx }}
    >
      {rows.flatMap((row, y) =>
        [...row].map((char, x) =>
          char === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={colors[char]} />
          )
        )
      )}
    </Box>
  );
}
