import { PrismaClient, Unit } from '@prisma/client';
import type { Position, Worker, WorkType } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('DATABASE_URL is not set');
}

const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl }),
});

function rand<T>(arr: T[]) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {
    await prisma.journal.deleteMany();
    await prisma.worker.deleteMany();
    await prisma.workType.deleteMany();
    await prisma.position.deleteMany();

    const positionsData = [
        'Прораб',
        'Инженер',
        'Архитектор',
        'Электрик',
        'Рабочий',
    ];

    const positions: Position[] = await Promise.all(
        positionsData.map((name) => prisma.position.create({ data: { name } })),
    );

    const positionMap = Object.fromEntries(positions.map((p) => [p.name, p]));

    const workTypesData = [
        'Бетонные работы',
        'Кладка кирпича',
        'Армирование',
        'Монтаж опалубки',
        'Земляные работы',
        'Штукатурка',
    ];

    const workTypes: WorkType[] = await Promise.all(
        workTypesData.map((name) => prisma.workType.create({ data: { name } })),
    );

    const names = [
        'Иван Петров',
        'Алексей Сидоров',
        'Дмитрий Иванов',
        'Сергей Кузнецов',
        'Андрей Смирнов',
        'Никита Волков',
        'Павел Морозов',
        'Егор Фёдоров',
        'Максим Орлов',
        'Роман Зайцев',
    ];

    const workers: Worker[] = [];

    for (let i = 0; i < names.length; i++) {
        let position: Position;

        // логика ролей
        if (i === 0) position = positionMap['Прораб'];
        else if (i <= 2) position = positionMap['Инженер'];
        else if (i <= 4) position = positionMap['Архитектор'];
        else if (i <= 6) position = positionMap['Электрик'];
        else position = positionMap['Рабочий'];

        const worker = await prisma.worker.create({
            data: {
                fullName: names[i],
                positionId: position.id,
            },
        });

        workers.push(worker);
    }

    const units = [Unit.M3, Unit.M2, Unit.M, Unit.KG, Unit.T, Unit.PCS];

    for (let i = 0; i < 20; i++) {
        await prisma.journal.create({
            data: {
                date: new Date(Date.now() - randomInt(0, 7) * 86400000),
                volume: randomInt(1, 30),
                unit: rand(units),
                workerId: rand(workers).id,
                workTypeId: rand(workTypes).id,
            },
        });
    }
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
