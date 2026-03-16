import { Game } from "./game.entity";

export class Category {
  id: number;
  name: string;
  games?: Game[];
}