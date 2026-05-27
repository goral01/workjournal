import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWorkerDto, UpdateWorkerDto } from './dto';

@Injectable()
export class WorkerService {
    constructor(private prisma: PrismaService) {}

    async findAll() {
        return await this.prisma.worker.findMany({
            include: {
                position: true,
            },
        });
    }

    create(data: CreateWorkerDto) {
        return this.prisma.worker.create({
            data,
            include: { position: true },
        });
    }

    update(id: string, data: UpdateWorkerDto) {
        return this.prisma.worker.update({
            where: { id },
            data,
        });
    }

    delete(id: string) {
        return this.prisma.worker.delete({ where: { id } });
    }
}
