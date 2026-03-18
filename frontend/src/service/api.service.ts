import axios from "axios";
import {
  BoardGameSchema,
  BoardGameListSchema,
  CategoryListSchema,
  MechanicListSchema,
  type BoardGame,
  type Category,
  type Mechanic,
  type UpdateBoardGame,
} from "../Types/BoardGame";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const getAllGames = async (): Promise<BoardGame[]> => {
  const response = await api.get("/games");
  return BoardGameListSchema.parse(response.data);
};

export const getGameById = async (id: number): Promise<BoardGame> => {
  const response = await api.get(`/games/${id}`);
  return BoardGameSchema.parse(response.data);
};

export const updateGame = async (
  id: number,
  data: UpdateBoardGame,
): Promise<BoardGame> => {
  const response = await api.put(`/games/${id}`, data);
  return BoardGameSchema.parse(response.data);
};

export const deleteGame = async (id: number): Promise<void> => {
  await api.delete(`/games/${id}`);
};

export const getAllCategories = async (): Promise<Category[]> => {
  const response = await api.get("/categories");
  return CategoryListSchema.parse(response.data);
};

export const getAllMechanics = async (): Promise<Mechanic[]> => {
  const response = await api.get("/mechanics");
  return MechanicListSchema.parse(response.data);
};

export default api;
