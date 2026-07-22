import { useState } from "react";
import {
  Box,
  Typography,
  Link,
} from "@mui/material";

import { loginUser } from "../../services/authService";
import { useNavigate, Link as RouterLink } from "react-router-dom";

import Logo from "../ui/Logo";
import Card from "../ui/Card";
import TextField from "../ui/TextField";
import PasswordField from "../ui/PasswordField";
import Button from "../ui/Button";

import logo from "../../assets/logos/iconlogo.png";

const LoginForm = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleLogin = async () => {
    try {

      const response = await loginUser(formData);

      console.log(response);

      localStorage.setItem("token", response.token);
      localStorage.setItem("email", response.email);
      localStorage.setItem("fullName", response.fullName);

      alert("Login Successful");

      // dashboard
      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      alert("Invalid Email or Password");

    }
  };

  return (
    <Card>

      <Logo logo={logo} size="medium" />

      <Box
        sx={{
          textAlign: "center",
          mt: 1,
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
          }}
        >
          Welcome Back 👋
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mt: 1,
            fontSize: "0.98rem",
            lineHeight: 1.6,
          }}
        >
          Continue your journey with Fundoo Notes.
        </Typography>
      </Box>

      <TextField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />

      <PasswordField
        label="Password"
        name="password"
        value={formData.password}
        onChange={handleChange}
      />

      <Box mt={1} textAlign="right">
        <Link
          href="#"
          underline="hover"
        >
          Forgot Password?
        </Link>
      </Box>

      <Button
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleLogin}
      >
        Continue
      </Button>

      <Typography
        mt={3}
        textAlign="center"
      >
        Don't have an account?{" "}
        <Link
          component={RouterLink}
          to="/register"
          underline="hover"
        >
          Create Account
          
        </Link>
      </Typography>

    </Card>
  );
};

export default LoginForm;