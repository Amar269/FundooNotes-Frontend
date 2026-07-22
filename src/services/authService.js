import api from "./api";

// Register User
export const registerUser = async (userData) => {
  const response = await api.post("/User/register", userData);
  return response.data;
};

// Login User
export const loginUser = async (loginData) => {
  const response = await api.post("/User/login", loginData);
  return response.data;
};