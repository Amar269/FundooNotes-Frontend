import { useState } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const PasswordField = ({ sx = {}, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextField
      fullWidth
      margin="normal"
      variant="outlined"
      type={showPassword ? "text" : "password"}
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "16px",

          "&:hover": {
                        transform: "translateY(-2px)",
                      },

                      "&:hover fieldset": {
                        borderColor: "#4F7BFF",
                      },

          "&.Mui-focused fieldset": {
            borderWidth: "2px",
            borderColor: "#1E5EFF",
            backgroundColor: "rgba(255,255,255,.75)",
            transition: "all .3s ease",
          },
        },

        ...sx,
      }}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                edge="end"
              >
                {showPassword ? (
                  <VisibilityOff />
                ) : (
                  <Visibility />
                )}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default PasswordField;