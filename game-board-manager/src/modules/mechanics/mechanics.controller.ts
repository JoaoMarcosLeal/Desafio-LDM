import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { MechanicsService } from './mechanics.service';
import { Mechanic as MechanicModel } from '../../generated/prisma';

@Controller('mechanics')
export class MechanicsController {
  constructor(private readonly mechanicsService: MechanicsService) {}

  @Get(':id')
  async getMechanicById(@Param('id') id: string): Promise<MechanicModel | null> {
    return this.mechanicsService.mechanic({ id: Number(id) });
  }

  @Get()
  async getAllMechanics(): Promise<MechanicModel[]> {
    return this.mechanicsService.mechanics({});
  }

  @Post()
  async createMechanic(
    @Body() mechanicData: { name: string },
  ): Promise<MechanicModel> {
    return this.mechanicsService.createMechanic(mechanicData);
  }

  @Put(':id')
  async updateMechanic(
    @Param('id') id: string,
    @Body() mechanicData: { name: string },
  ): Promise<MechanicModel> {
    return this.mechanicsService.updateMechanic({
      where: { id: Number(id) },
      data: mechanicData,
    });
  }

  @Delete(':id')
  async deleteMechanic(@Param('id') id: string): Promise<MechanicModel> {
    return this.mechanicsService.deleteMechanic({ id: Number(id) });
  }
}
