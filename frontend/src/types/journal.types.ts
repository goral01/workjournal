import type { Worker } from './worker.types';
import type { WorkType } from './workType.types';
import type { Unit } from '../shared/units';

export interface Journal {
    id: string;
    date: string;
    volume: number;
    unit: Unit;
    workerId: string;
    workTypeId: string;
    worker: Worker;
    workType: WorkType;
    createdAt: string;
}
