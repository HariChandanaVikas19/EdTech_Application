import axios from "axios";
let BaseURL = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:5000",
});
export default BaseURL;
