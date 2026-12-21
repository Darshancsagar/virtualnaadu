import { createTheme } from "@mui/material/styles";
import { brand } from "./src/styles/brand";

const theme = createTheme({
  palette: {
    primary: {
      main: brand.primary,
      dark: brand.primaryDark,
      light: "#66BB6A",
    },
    secondary: {
      main: brand.accent,
    },
    background: {
      default: brand.primarySurface,
      paper: brand.surface,
    },
    text: {
      primary: brand.text,
      secondary: brand.textMuted,
    },
  },
});

export default theme;
