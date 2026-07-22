import { Box } from "@mui/material";
import branding from "../../config/branding";

const Logo = ({ logo, size = "medium" }) => {
  const logoSize = {
    small: 80,
    medium: 95,
    large: 150,
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        mb: 3,
      }}
    >
      <Box
        component="img"
        src={logo}
        alt={branding.appName}
        sx={{
          width: logoSize[size],
          display: "block",
          mx: "auto",
        }}
      />
    </Box>
  );
};

export default Logo;