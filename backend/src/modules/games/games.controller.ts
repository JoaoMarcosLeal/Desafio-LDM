import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { GamesService } from './games.service';
import { Game as GameModel } from '../../generated/prisma';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get(':id')
  async getGameById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GameModel | null> {
    return this.gamesService.game({ id });
  }

  @Get()
  async getAllGames(): Promise<GameModel[]> {
    return this.gamesService.games({});
  }

  @Get('filtered-games/:searchString')
  async getFilteredGames(
    @Param('searchString') searchString: string,
  ): Promise<GameModel[]> {
    return this.gamesService.games({
      where: {
        OR: [
          { title: { contains: searchString, mode: 'insensitive' } },
          { description: { contains: searchString, mode: 'insensitive' } },
        ],
      },
    });
  }

  @Post()
  async createGame(
    @Body()
    gameData: {
      title: string;
      description: string;
      releaseYear: number;
      minPlayers: number;
      maxPlayers: number;
      playingTime: number;
      imageUrl: string;
      categoryIds?: number[];
      mechanicIds?: number[];
    },
  ): Promise<GameModel> {
    const { categoryIds, mechanicIds, ...data } = gameData;
    return this.gamesService.createGame({
      ...data,
      categories: {
        connect: categoryIds?.map((id) => ({ id })),
      },
      mechanics: {
        connect: mechanicIds?.map((id) => ({ id })),
      },
    });
  }

  @Put(':id')
  async updateGame(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    gameData: {
      title?: string;
      description?: string;
      releaseYear?: number;
      minPlayers?: number;
      maxPlayers?: number;
      playingTime?: number;
      imageUrl?: string;
      categoryIds?: number[];
      mechanicIds?: number[];
    },
  ): Promise<GameModel> {
    const { categoryIds, mechanicIds, ...data } = gameData;
    
    return this.gamesService.updateGame({
      where: { id },
      data: {
        ...data,
        categories: categoryIds ? {
          set: categoryIds.map((id) => ({ id })),
        } : undefined,
        mechanics: mechanicIds ? {
          set: mechanicIds.map((id) => ({ id })),
        } : undefined,
      },
    });
  }

  @Delete(':id')
  async deleteGame(@Param('id', ParseIntPipe) id: number): Promise<GameModel> {
    return this.gamesService.deleteGame({ id });
  }
}
