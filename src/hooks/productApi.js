// src/services/productService.js
import axios from "axios";
import.meta.env;

// set your backend base url in vite config or .env file
// e.g. VITE_API_BASE_URL=http://localhost:5000/api
const API_BASE_URL = "http://localhost:5000/api";

// get all products
export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data; // should return array of products
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};
