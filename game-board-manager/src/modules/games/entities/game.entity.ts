import { Category } from "./category.entity";
import { Mechanic } from "./mechanic.entity";

export class Game {
  id: number;
  title: string;
  description: string;
  releaseYear: number;
  minPlayers: number;
  maxPlayers: number;
  playingTime: number; // minutos
  imageUrl: string;

  // Relacionamentos com outras entidades 
  categories: Category[];
  mechanics: Mechanic[];
}
