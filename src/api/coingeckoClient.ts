import axios from "axios";

const coingecko = axios.create({
  baseURL: import.meta.env.VITE_CG_BASE_URL,
  
});

export default coingecko;

