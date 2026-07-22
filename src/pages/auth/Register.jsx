import { Box, Grid } from "@mui/material";

import RegisterForm from "../../components/auth/RegisterForm";

import lightIllustration from "../../assets/images/login-illustration.png";
import backgroundLight from "../../assets/images/background-light.png";

const Register = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#F8FAFF 0%,#EEF3FF 45%,#FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Grid
        container
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${backgroundLight})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Grid
          size={{ xs: 0, md: 6 }}
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={lightIllustration}
            sx={{
              width: "100%",
              maxWidth: 550,
              borderRadius: "28px",
            }}
          />
        </Grid>

       <Grid
  size={{ xs: 12, md: 6 }}
  display="flex"
  justifyContent="center"
  alignItems="center"
  sx={{
    py: {
      xs: 5,
      md: 6,
    },

    px: {
      xs: 2,
      sm: 4,
      md: 6,
    },
  }}
>
  <RegisterForm />
</Grid>
          
      </Grid>
    </Box>
  );
};

export default Register;