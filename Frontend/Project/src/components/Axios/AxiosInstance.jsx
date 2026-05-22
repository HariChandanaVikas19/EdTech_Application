import axios from "axios";
 let BaseURL = axios.create({
    baseURL : `${import.meta.env.VITE_BASE_URL}`
});
export default BaseURL;