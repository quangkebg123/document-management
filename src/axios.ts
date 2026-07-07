import axios from "axios";

export const apiClient = axios.create({
  //   baseURL: process.env.NEXT_PUBLIC_API_URL,
  baseURL: "http://localhost:3001",
  timeout: 10000,
});
