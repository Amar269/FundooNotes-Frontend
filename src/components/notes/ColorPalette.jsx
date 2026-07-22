import { useState } from "react";
import {
  IconButton,
  Popover,
  Box,
} from "@mui/material";

import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";

const colors = [
  { name: "White", value: "#FFFFFF" },
  { name: "Red", value: "#F28B82" },
  { name: "Orange", value: "#FBBC04" },
  { name: "Yellow", value: "#FFF475" },
  { name: "Green", value: "#CCFF90" },
  { name: "Teal", value: "#A7FFEB" },
  { name: "Blue", value: "#CBF0F8" },
  { name: "Dark Blue", value: "#AECBFA" },
];

const ColorPalette = ({ onColorSelect }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton size="small" onClick={handleOpen}>
        <PaletteOutlinedIcon />
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 1,
            p: 2,
          }}
        >
          {colors.map((color) => (
            <Box
              key={color.name}
              onClick={() => {
                onColorSelect(color.name);
                handleClose();
              }}
              sx={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                bgcolor: color.value,
                cursor: "pointer",
                border: "1px solid #ccc",
              }}
            />
          ))}
        </Box>
      </Popover>
    </>
  );
};

export default ColorPalette;