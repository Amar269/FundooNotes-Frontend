import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useNavigate, useLocation } from "react-router-dom";

const drawerWidth = 250;
const collapsedWidth = 72;

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : collapsedWidth,
          transition: "all 0.3s ease",
          overflowX: "hidden",
          boxSizing: "border-box",

          top: "64px",
          height: "calc(100% - 64px)",

          bgcolor: "background.paper",
          borderRight: "1px solid",
          borderColor: "divider",
        },
      }}
    >
      <Toolbar />

      <List>

        {/* Notes */}

        <ListItemButton
          selected={location.pathname === "/dashboard"}
          onClick={() => navigate("/dashboard")}
          sx={{
            borderTopRightRadius: 30,
            borderBottomRightRadius: 30,
            mx: 1,

            "&:hover": {
              bgcolor: "action.hover",
            },

            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "#fff",

              "& .MuiListItemIcon-root": {
                color: "#fff",
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: "text.primary",
              minWidth: 0,
              mr: open ? 2 : "auto",
              justifyContent: "center",
            }}
          >
            <LightbulbOutlinedIcon />
          </ListItemIcon>

          {open && <ListItemText primary="Notes" />}
        </ListItemButton>

        {/* Reminder */}

        <ListItemButton
          sx={{
            borderTopRightRadius: 30,
            borderBottomRightRadius: 30,
            mx: 1,

            "&:hover": {
              bgcolor: "action.hover",
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: "text.primary",
              minWidth: 0,
              mr: open ? 2 : "auto",
              justifyContent: "center",
            }}
          >
            <NotificationsNoneOutlinedIcon />
          </ListItemIcon>

          {open && <ListItemText primary="Reminder" />}
        </ListItemButton>

        {/* Archive */}

        <ListItemButton
          selected={location.pathname === "/archive"}
          onClick={() => navigate("/archive")}
          sx={{
            borderTopRightRadius: 30,
            borderBottomRightRadius: 30,
            mx: 1,

            "&:hover": {
              bgcolor: "action.hover",
            },

            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "#fff",

              "& .MuiListItemIcon-root": {
                color: "#fff",
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: "text.primary",
              minWidth: 0,
              mr: open ? 2 : "auto",
              justifyContent: "center",
            }}
          >
            <ArchiveOutlinedIcon />
          </ListItemIcon>

          {open && <ListItemText primary="Archive" />}
        </ListItemButton>

        {/* Trash */}

        <ListItemButton
          selected={location.pathname === "/trash"}
          onClick={() => navigate("/trash")}
          sx={{
            borderTopRightRadius: 30,
            borderBottomRightRadius: 30,
            mx: 1,

            "&:hover": {
              bgcolor: "action.hover",
            },

            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "#fff",

              "& .MuiListItemIcon-root": {
                color: "#fff",
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: "text.primary",
              minWidth: 0,
              mr: open ? 2 : "auto",
              justifyContent: "center",
            }}
          >
            <DeleteOutlineOutlinedIcon />
          </ListItemIcon>

          {open && <ListItemText primary="Trash" />}
        </ListItemButton>

      </List>
    </Drawer>
  );
};

export default Sidebar;