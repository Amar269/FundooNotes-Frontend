import { createTheme } from "@mui/material/styles";
import colors from "./colors";
import typography from "./typography";

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,

      ...(mode === "light"
        ? {
            primary: { main: colors.light.primary },
            secondary: { main: colors.light.secondary },

            background: {
              default: colors.light.background,
              paper: colors.light.paper,
            },

            text: {
              primary: colors.light.textPrimary,
              secondary: colors.light.textSecondary,
            },

            divider: colors.light.divider,

            action: {
              hover: colors.light.hover,
            },
          }
        : {
            primary: { main: colors.dark.primary },
            secondary: { main: colors.dark.secondary },

            background: {
              default: colors.dark.background,
              paper: colors.dark.paper,
            },

            text: {
              primary: colors.dark.textPrimary,
              secondary: colors.dark.textSecondary,
            },

            divider: colors.dark.divider,

            action: {
              hover: colors.dark.hover,
            },
          }),
    },

    typography,

    shape: {
      borderRadius: 16,
    },
  });

export default getTheme;