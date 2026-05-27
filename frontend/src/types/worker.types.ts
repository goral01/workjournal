import type { Position } from './position.types';

export interface Worker {
    id: string;
    fullName: string;
    positionId: string;
    position: Position;
}
