import { z } from "zod";

export const CategorySchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Category = z.infer<typeof CategorySchema>;

export const MechanicSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Mechanic = z.infer<typeof MechanicSchema>;

export const BoardGameSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "O título é obrigatório"),
  description: z.string(),
  releaseYear: z.number().int().min(0),
  minPlayers: z.number().int().positive(),
  maxPlayers: z.number().int().positive(),
  playingTime: z.number().int().positive(),
  imageUrl: z.string(),
  categories: z.array(CategorySchema),
  mechanics: z.array(MechanicSchema),
});

export type BoardGame = z.infer<typeof BoardGameSchema>;

export const BoardGameListSchema = z.array(BoardGameSchema);
export const CategoryListSchema = z.array(CategorySchema);
export const MechanicListSchema = z.array(MechanicSchema);

export const UpdateBoardGameSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  description: z.string(),
  releaseYear: z.number().int().min(0),
  minPlayers: z.number().int().positive(),
  maxPlayers: z.number().int().positive(),
  playingTime: z.number().int().positive(),
  imageUrl: z.string(),
  categoryIds: z.array(z.number()),
  mechanicIds: z.array(z.number()),
});

export type UpdateBoardGame = z.infer<typeof UpdateBoardGameSchema>;
