import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateJournalDto, UpdateJournalDto } from './dto';

@Injectable()
export class JournalService {
    constructor(private prisma: PrismaService) {}

    findAll(sort: 'asc' | 'desc' = 'desc') {
        return this.prisma.journal.findMany({
            include: {
                worker: {
                    include: { position: true },
                },
                workType: true,
            },
            orderBy: {
                date: sort,
            },
        });
    }

    create(data: CreateJournalDto) {
        return this.prisma.journal.create({
            data: {
                date: new Date(data.date),
                volume: Number(data.volume),
                unit: data.unit,
                workerId: data.workerId,
                workTypeId: data.workTypeId,
            },
        });
    }

    findOne(id: string) {
        return this.prisma.journal.findUnique({
            where: { id },

            include: {
                worker: {
                    include: {
                        position: true,
                    },
                },

                workType: true,
            },
        });
    }

    update(id: string, data: UpdateJournalDto) {
        return this.prisma.journal.update({
            where: { id },

            data: {
                ...(data.date && {
                    date: new Date(data.date),
                }),

                ...(data.volume !== undefined && {
                    volume: Number(data.volume),
                }),

                ...(data.unit && {
                    unit: data.unit,
                }),

                ...(data.workerId && {
                    workerId: data.workerId,
                }),

                ...(data.workTypeId && {
                    workTypeId: data.workTypeId,
                }),
            },
        });
    }

    delete(id: string) {
        return this.prisma.journal.delete({ where: { id } });
    }
}
