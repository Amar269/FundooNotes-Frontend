import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";

import Navbar from "../components/dashboard/Navbar";
import Sidebar from "../components/dashboard/Sidebar";

const DashboardLayout = ({
  children,
  darkMode,
  setDarkMode,
}) => {
  const [open, setOpen] = useState(true);

  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: "background.default",
        color: "text.primary",
        minHeight: "100vh",
        transition: "all .3s ease",
      }}
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        toggleDrawer={() => {
          setOpen((prev) => !prev);
        }}
      />

      <Sidebar open={open} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: "64px",

          bgcolor: theme.palette.background.default,
          color: theme.palette.text.primary,

          minHeight: "calc(100vh - 64px)",

          transition: "all .3s ease",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;