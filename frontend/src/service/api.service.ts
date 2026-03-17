import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getAllGames = async () => {
  const response = await api.get("/games");
  return response.data;
};

export default api;
