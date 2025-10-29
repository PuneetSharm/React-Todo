import axios from "axios";

const baseUrl = "http://localhost:5198";

export const axiosApi = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});
