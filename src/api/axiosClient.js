import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE || "https://api.pulsedlabs.com";

const axiosClient = axios.create({
  baseURL: BASE,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
