import { Button as MuiButton } from "@mui/material";

const Button = ({ children, ...props }) => {
  return (
    <MuiButton
      variant="contained"
      fullWidth
      size="large"
      {...props}
      sx={{
        height: 54,
        borderRadius: "14px",

        textTransform: "none",
        fontSize: "1rem",
        fontWeight: 600,

        position: "relative",
        overflow: "hidden",

        background: "linear-gradient(135deg,#1E5EFF,#5E81FF)",

        transition: "all .35s ease",

        "&:hover": {
          background: "linear-gradient(135deg,#1548D8,#4D73FF)",
          transform: "translateY(-2px)",
          boxShadow: "0 12px 28px rgba(30,94,255,.35)",
        },

        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: "-120%",
          width: "60%",
          height: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent)",
          transform: "skewX(-25deg)",
          transition: "all .8s",
        },

        "&:hover::before": {
          left: "150%",
        },
      }}
    >
      {children}
    </MuiButton>
  );
};

export default Button;