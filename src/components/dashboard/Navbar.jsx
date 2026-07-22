import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  InputBase,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ViewAgendaOutlinedIcon from "@mui/icons-material/ViewAgendaOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

import ProfileMenu from "./ProfileMenu";
import Logo from "../../assets/logos/iconlogo.png";

const Navbar = ({
  toggleDrawer,
  darkMode,
  setDarkMode,
}) => {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar>

        {/* Menu */}

        <IconButton onClick={toggleDrawer}>
          <MenuIcon />
        </IconButton>

        {/* Logo */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mr: 4,
            ml: 1,
          }}
        >
          <img
            src={Logo}
            alt="Fundoo Notes"
            style={{
              width: 42,
              height: 42,
              marginRight: 10,
            }}
          />

          <Typography
            variant="h5"
            sx={{
              fontWeight: 500,
            }}
          >
            Fundoo Notes
          </Typography>
        </Box>

        {/* Search */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "action.hover",
            px: 2,
            py: 0.8,
            borderRadius: "12px",
            width: "55%",
            maxWidth: 720,
          }}
        >
          <SearchIcon sx={{ mr: 1 }} />

          <InputBase
            placeholder="Search your notes..."
            fullWidth
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Right */}

        <IconButton>
          <RefreshIcon />
        </IconButton>

        <IconButton>
          <ViewAgendaOutlinedIcon />
        </IconButton>

        <IconButton>
          <SettingsOutlinedIcon />
        </IconButton>

        {/* Dark Mode */}

        <IconButton
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? (
            <LightModeOutlinedIcon />
          ) : (
            <DarkModeOutlinedIcon />
          )}
        </IconButton>

        <ProfileMenu />

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;