import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePositionDto, UpdatePositionDto } from './dto';

@Injectable()
export class PositionService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.position.findMany({
      include: { workers: true },
    });
  }

  create(data: CreatePositionDto) {
    return this.prisma.position.create({ data });
  }

  update(id: string, data: UpdatePositionDto) {
    return this.prisma.position.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return this.prisma.position.delete({ where: { id } });
  }
}