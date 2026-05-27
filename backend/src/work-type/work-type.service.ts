import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWorkTypeDto, UpdateWorkTypeDto } from './dto';

@Injectable()
export class WorkTypeService {
    constructor(private prisma: PrismaService) {}

    findAll() {
        return this.prisma.workType.findMany({
            include: { journals: true },
        });
    }

    create(data: CreateWorkTypeDto) {
        return this.prisma.workType.create({ data });
    }

    update(id: string, data: UpdateWorkTypeDto) {
        return this.prisma.workType.update({
            where: { id },
            data,
        });
    }

    delete(id: string) {
        return this.prisma.workType.delete({ where: { id } });
    }
}
