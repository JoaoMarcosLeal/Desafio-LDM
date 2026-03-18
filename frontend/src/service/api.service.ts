import axios from "axios";
import type { BoardGame, Category, Mechanic } from "../Types/BoardGame";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getAllGames = async (): Promise<BoardGame[]> => {
  const response = await api.get("/games");
  return response.data;
};

export const getGameById = async (id: number): Promise<BoardGame> => {
  const response = await api.get(`/games/${id}`);
  return response.data;
};

export const updateGame = async (id: number, data: any): Promise<BoardGame> => {
  const response = await api.put(`/games/${id}`, data);
  return response.data;
};

export const deleteGame = async (id: number): Promise<void> => {
  await api.delete(`/games/${id}`);
};

export const getAllCategories = async (): Promise<Category[]> => {
  const response = await api.get("/categories");
  return response.data;
};

export const getAllMechanics = async (): Promise<Mechanic[]> => {
  const response = await api.get("/mechanics");
  return response.data;
};

export default api;
