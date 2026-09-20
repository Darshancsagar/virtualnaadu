import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2E7D32",
      dark: "#1B5E20",
      light: "#66BB6A",
    },
    secondary: {
      main: "#F9A825",
    },
    background: {
      default: "#F6FAF5",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1F2933",
      secondary: "#4B5563",
    },
  },
});

export default theme;
