import { useState } from "react";
import {
  Box,
  Typography,
  Link,
} from "@mui/material";
import { registerUser } from "../../services/authService";
import Logo from "../ui/Logo";
import Card from "../ui/Card";
import TextField from "../ui/TextField";
import PasswordField from "../ui/PasswordField";
import Button from "../ui/Button";
import { Link as RouterLink } from "react-router-dom";
import logo from "../../assets/logos/iconlogo.png";


const RegisterForm = () => {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  const handleRegister = async () => {
  try {

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const user = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
    };

    const response = await registerUser(user);

    console.log("Register Success:", response);

    alert("Account created successfully!");

  } catch (error) {

    console.error(error);

    alert("Registration Failed");

  }
};
  return (
    <Card>
      <Logo logo={logo} size="medium" />

      <Box
        sx={{
          textAlign: "center",
          mt: 1,
          mb: 4,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
          }}
        >
          Create Account ✨
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
          }}
        >
          Start organizing your ideas today.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
        }}
      >
       <TextField
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          fullWidth
        />

        <TextField
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              fullWidth
            />
      </Box>

      <TextField
            label="Email Address"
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

      <PasswordField
              label="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

      <Button
            fullWidth
            sx={{ mt: 3 }}
            onClick={handleRegister}
          >
        Create Account
      </Button>

      <Typography
        mt={3}
        textAlign="center"
      >
        Already have an account?{" "}
        <Link
                component={RouterLink}
                to="/login"
                underline="hover"
                >
                Login
        </Link>
      </Typography>
    </Card>
  );
};

export default RegisterForm;