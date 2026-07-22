import { useState } from "react";
import {
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProfileMenu = () => {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const user = {
    fullName: localStorage.getItem("fullName") || "User",
    email: localStorage.getItem("email") || "",
  };

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("fullName");

    navigate("/login");
  };

  return (
    <>
      <Avatar
        onClick={handleOpen}
        sx={{
          ml: 2,
          bgcolor: "#1A73E8",
          cursor: "pointer",
        }}
      >
        {user.fullName.charAt(0).toUpperCase()}
      </Avatar>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <Box
          sx={{
            px: 2,
            py: 1,
            minWidth: 240,
          }}
        >
          <Typography fontWeight={600}>
            {user.fullName}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {user.email}
          </Typography>
        </Box>

        <Divider />

        <MenuItem onClick={handleClose}>
          My Profile
        </MenuItem>

        <MenuItem onClick={handleClose}>
          Settings
        </MenuItem>

        <Divider />

        <MenuItem
          onClick={handleLogout}
          sx={{
            color: "red",
            fontWeight: 600,
          }}
        >
          Logout
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileMenu;