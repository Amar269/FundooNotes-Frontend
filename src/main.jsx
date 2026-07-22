import React, { useMemo, useState } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { ThemeProvider, CssBaseline } from "@mui/material";

import getTheme from "./theme/theme";

import "@fontsource/poppins";

function Root() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () => getTheme(darkMode ? "dark" : "light"),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <App
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);