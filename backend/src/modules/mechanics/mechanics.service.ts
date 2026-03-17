import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Mechanic, Prisma } from '../../generated/prisma';

@Injectable()
export class MechanicsService {
  constructor(private prisma: PrismaService) {}

  async mechanic(
    mechanicWhereUniqueInput: Prisma.MechanicWhereUniqueInput,
  ): Promise<Mechanic | null> {
    return this.prisma.mechanic.findUnique({
      where: mechanicWhereUniqueInput,
      include: {
        games: true,
      },
    });
  }

  async mechanics(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.MechanicWhereUniqueInput;
    where?: Prisma.MechanicWhereInput;
    orderBy?: Prisma.MechanicOrderByWithRelationInput;
  }): Promise<Mechanic[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.mechanic.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
      include: {
        games: true,
      },
    });
  }

  async createMechanic(data: Prisma.MechanicCreateInput): Promise<Mechanic> {
    return this.prisma.mechanic.create({
      data,
    });
  }

  async updateMechanic(params: {
    where: Prisma.MechanicWhereUniqueInput;
    data: Prisma.MechanicUpdateInput;
  }): Promise<Mechanic> {
    const { where, data } = params;
    return this.prisma.mechanic.update({
      data,
      where,
    });
  }

  async deleteMechanic(where: Prisma.MechanicWhereUniqueInput): Promise<Mechanic> {
    return this.prisma.mechanic.delete({
      where,
    });
  }
}
