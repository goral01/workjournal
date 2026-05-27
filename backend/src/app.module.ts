import { Module } from '@nestjs/common';
import { WorkerModule } from './worker/worker.module';
import { WorkTypeModule } from './work-type/work-type.module';
import { JournalModule } from './journal/journal.module';
import { PositionModule } from './position/position.module';

@Module({
    imports: [WorkerModule, WorkTypeModule, JournalModule, PositionModule],
    controllers: [],
    providers: [],
})
export class AppModule {}
