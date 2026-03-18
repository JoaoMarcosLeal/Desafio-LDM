export interface Category {
  id: number;
  name: string;
}

export interface Mechanic {
  id: number;
  name: string;
}

export interface BoardGame {
  id: number;
  title: string;
  description: string;
  releaseYear: number;
  minPlayers: number;
  maxPlayers: number;
  playingTime: number;
  imageUrl: string;
  categories: Category[];
  mechanics: Mechanic[];
}
