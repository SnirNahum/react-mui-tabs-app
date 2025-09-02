import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/";

export async function get(endpoint) {
  try {
    const response = await axios.get(`${BASE_URL}${endpoint}`);
    return response.data;
  } catch (err) {
    console.error("GET error:", err);
    throw err;
  }
}
