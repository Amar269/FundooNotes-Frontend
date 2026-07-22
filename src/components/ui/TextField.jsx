import { TextField as MuiTextField } from "@mui/material";

const TextField = ({ sx = {}, ...props }) => {
  return (
    <MuiTextField
      fullWidth
      variant="outlined"
      margin="normal"
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "16px",
          backgroundColor: "rgba(255,255,255,0.75)",
          transition: "all .3s ease",

          "& input": {
            padding: "16px",
          },

          "& fieldset": {
            borderColor: "#D9E2F2",
          },

          "&:hover": {
            transform: "translateY(-2px)",
          },

          "&:hover fieldset": {
            borderColor: "#4F7BFF",
          },

          "&.Mui-focused": {
            backgroundColor: "#fff",
          },

          "&.Mui-focused fieldset": {
            borderWidth: "2px",
            borderColor: "#1E5EFF",
          },
        },

        ...sx,
      }}
    />
  );
};

export default TextField;