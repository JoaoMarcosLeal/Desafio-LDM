import { Game } from "./game.entity";

export class Mechanic {
  id: number;
  name: string;
  games?: Game[];
}
