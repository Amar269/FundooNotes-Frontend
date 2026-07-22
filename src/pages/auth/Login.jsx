import { Box, Grid } from "@mui/material";

import LoginForm from "../../components/auth/LoginForm";

import lightIllustration from "../../assets/images/login-illustration.png";

import backgroundLight from "../../assets/images/background-light.png";
import backgroundDark from "../../assets/images/background-dark.png";


const Login = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #F8FAFF 0%, #EEF3FF 45%, #FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Left Blue Glow */}
      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "#1E5EFF22",
          filter: "blur(120px)",
          top: -120,
          left: -120,
        }}
      />

      {/* Bottom Right Gold Glow */}
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#F7B73122",
          filter: "blur(120px)",
          bottom: -100,
          right: -80,
        }}
      />

      {/* Center Purple Glow */}
      <Box
        sx={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "#7B61FF18",
          filter: "blur(100px)",
          top: "35%",
          left: "45%",
        }}
      />
      <Grid
            container
            sx={{
                minHeight: "100vh",

                backgroundImage: `url(${backgroundLight})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
    >

           {/* Left Section */}
        <Grid
          size={{ xs: 0, md: 6 }}
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            justifyContent: "center",
            alignItems: "center",
            pr: 2 ,
          }}
        >
          <Box
            component="img"
            src={lightIllustration}
            alt="Login Illustration"
            sx={{
                    width: "100%",
                    maxWidth: 560,

                    borderRadius: "28px",

                    filter: "drop-shadow(0px 35px 60px rgba(30,94,255,.20))",

                    animation: "floatImage 6s ease-in-out infinite",

                    transition: "transform .45s ease",

                    cursor: "pointer",

                    "&:hover": {
                        transform:
                        "translateY(-14px) scale(1.03) rotate(-1deg)",
                    },

                    "@keyframes floatImage": {
                        "0%": {
                        transform: "translateY(0px)",
                        },

                        "50%": {
                        transform: "translateY(-14px)",
                        },

                        "100%": {
                        transform: "translateY(0px)",
                        },
                    },
                }}
          />
        </Grid>

        {/* Right Section */}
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
          <LoginForm />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Login;