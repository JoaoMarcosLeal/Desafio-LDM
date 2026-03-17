import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { GamesService } from './games.service';
import { Game as GameModel } from '../../generated/prisma';

@Controller()
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('game/:id')
  async getGameById(@Param('id') id: number): Promise<GameModel | null> {
    return this.gamesService.game({ id });
  }

  @Get('games')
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

  @Post('game')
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

  @Put('game/:id')
  async updateGame(
    @Param('id') id: number,
    @Body()
    gameData: {
      title?: string;
      description?: string;
    },
  ): Promise<GameModel> {
    return this.gamesService.updateGame({
      where: { id },
      data: gameData,
    });
  }

  @Delete('game/:id')
  async deleteGame(@Param('id') id: number): Promise<GameModel> {
    return this.gamesService.deleteGame({ id });
  }
}
