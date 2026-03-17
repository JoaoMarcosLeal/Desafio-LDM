import { Module } from '@nestjs/common';
import { GamesModule } from './modules/games/games.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { MechanicsModule } from './modules/mechanics/mechanics.module';

@Module({
  imports: [GamesModule, CategoriesModule, MechanicsModule],
})
export class AppModule {}
