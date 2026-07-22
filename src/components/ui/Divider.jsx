import { Divider as MuiDivider, Typography, Box } from "@mui/material";

const Divider = ({ text = "OR" }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        my: 3,
      }}
    >
      <MuiDivider sx={{ flex: 1 }} />

      <Typography
        sx={{
          px: 2,
          color: "text.secondary",
          fontSize: "0.85rem",
        }}
      >
        {text}
      </Typography>

      <MuiDivider sx={{ flex: 1 }} />
    </Box>
  );
};

export default Divider;