import axios from "axios";

// Create one Axios instance
const api = axios.create({
   // baseURL: "http://localhost:5000"
   baseURL: import.meta.env.VITE_API_URL
});

// Export it so other files can use it
export default api;