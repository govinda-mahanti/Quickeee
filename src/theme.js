import { createTheme } from "@mui/material/styles";

// Palette pulled from the hero artwork: warm paper, ink outlines, sunny orange.
export const tokens = {
  paper: "#FFF7E6",
  cream: "#FBEED3",
  tan: "#E3C99B",
  ink: "#2A2235",
  navy: "#1E2235",
  orange: "#F9A93B",
  orangeDeep: "#E5762B",
  red: "#D8413A",
  sky: "#4C9DB8",
  leaf: "#5E9B3E",
};

const displayFont = '"Pixelify Sans", "Nunito", system-ui, sans-serif';
const bodyFont = '"Nunito", system-ui, sans-serif';

// Chunky "pixel" button shadow: a hard offset instead of a blur.
const hardShadow = (size = 4, color = tokens.ink) => `0 ${size}px 0 ${color}`;

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: tokens.orange, dark: tokens.orangeDeep, contrastText: tokens.ink },
    secondary: { main: tokens.navy, contrastText: "#fff" },
    error: { main: tokens.red },
    success: { main: tokens.leaf },
    info: { main: tokens.sky },
    background: { default: tokens.cream, paper: tokens.paper },
    text: { primary: tokens.ink, secondary: "#6B5E73" },
    divider: tokens.tan,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: bodyFont,
    fontWeightBold: 800,
    h1: { fontFamily: displayFont, fontWeight: 700, lineHeight: 1.05 },
    h2: { fontFamily: displayFont, fontWeight: 700, lineHeight: 1.1 },
    h3: { fontFamily: displayFont, fontWeight: 700, lineHeight: 1.15 },
    h4: { fontFamily: displayFont, fontWeight: 700, lineHeight: 1.2 },
    h5: { fontFamily: displayFont, fontWeight: 600, lineHeight: 1.25 },
    h6: { fontFamily: displayFont, fontWeight: 600, lineHeight: 1.3 },
    button: { fontFamily: bodyFont, fontWeight: 800, textTransform: "none", letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { minWidth: 320, scrollBehavior: "smooth" },
        body: {
          backgroundColor: tokens.cream,
          // Faint graph-paper grid, like the mockup's background.
          backgroundImage: `linear-gradient(${tokens.tan}55 1px, transparent 1px), linear-gradient(90deg, ${tokens.tan}55 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          backgroundAttachment: "fixed",
        },
        "::selection": { background: tokens.orange, color: tokens.ink },
        "*:focus-visible": { outline: `3px solid ${tokens.sky}`, outlineOffset: 3 },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.001ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.001ms !important",
            scrollBehavior: "auto !important",
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: false },
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 10,
          padding: "10px 20px",
          transition: "transform .12s ease, box-shadow .12s ease, background-color .15s ease",
          ...(ownerState.variant === "contained" && {
            border: `3px solid ${tokens.ink}`,
            boxShadow: hardShadow(4),
            "&:hover": { transform: "translateY(-2px)", boxShadow: hardShadow(6) },
            "&:active": { transform: "translateY(3px)", boxShadow: hardShadow(1) },
            "&.Mui-disabled": {
              border: `3px solid ${tokens.tan}`,
              boxShadow: hardShadow(3, tokens.tan),
              background: "#EFE2C6",
              color: "#A89A86",
            },
          }),
          ...(ownerState.variant === "outlined" && {
            border: `3px solid ${tokens.ink}`,
            color: tokens.ink,
            background: tokens.paper,
            "&:hover": { border: `3px solid ${tokens.ink}`, background: "#FFEBC4" },
          }),
          ...(ownerState.variant === "text" && {
            ...(ownerState.color === "primary" && { color: tokens.ink }),
            fontWeight: 800,
            "&:hover": { background: "#FFEBC4" },
          }),
        }),
        sizeLarge: { padding: "14px 28px", fontSize: "1.05rem" },
        sizeSmall: { padding: "5px 12px", borderWidth: 2 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: "transform .12s ease, background-color .15s ease", "&:hover": { background: "#FFEBC4" }, "&:active": { transform: "scale(.9)" } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
        outlined: { border: `2px solid ${tokens.tan}` },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: tokens.paper,
          borderRadius: 10,
          "& fieldset": { border: `2px solid ${tokens.ink}` },
          "&:hover fieldset": { borderColor: tokens.ink },
          "&.Mui-focused fieldset": { border: `3px solid ${tokens.orangeDeep}` },
          "&.Mui-error fieldset": { borderColor: tokens.red },
        },
        input: { padding: "12px 14px" },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { fontWeight: 700, color: tokens.ink } } },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 800, border: `2px solid ${tokens.ink}`, borderRadius: 8 },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 800,
          border: `2px solid ${tokens.ink}`,
          color: tokens.ink,
          background: tokens.paper,
          "&.Mui-selected": { background: tokens.orange, color: tokens.ink, "&:hover": { background: tokens.orange } },
          "&:hover": { background: "#FFEBC4" },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: { paper: { background: tokens.paper, borderLeft: `4px solid ${tokens.ink}` } },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 14, borderRadius: 4, border: `2px solid ${tokens.ink}`, background: "#F3E2BD" },
        bar: { borderRadius: 0, backgroundImage: `repeating-linear-gradient(90deg, ${tokens.orange} 0 10px, ${tokens.orangeDeep} 10px 12px)` },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { border: `2px solid ${tokens.ink}`, borderRadius: 10, fontWeight: 700 } },
    },
    MuiTooltip: {
      styleOverrides: { tooltip: { background: tokens.ink, fontWeight: 700 }, arrow: { color: tokens.ink } },
    },
  },
});

export { hardShadow, displayFont };
