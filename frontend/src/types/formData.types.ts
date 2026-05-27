import type { Unit } from '../shared/units';

export interface FormData {
    date: string;
    volume: number;
    unit: Unit | '';
    workerId: string;
    workTypeId: string;
}
