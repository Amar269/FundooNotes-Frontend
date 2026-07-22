import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7034/gateway",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;




// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://localhost:7221/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default api;