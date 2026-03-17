import { Module } from '@nestjs/common';
import { MechanicsService } from './mechanics.service';
import { MechanicsController } from './mechanics.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [MechanicsController],
  providers: [MechanicsService, PrismaService],
})
export class MechanicsModule {}
