import { api } from './axios';

import type { Position } from '../types/position.types';

export const getPositions = async () => {
    const { data } = await api.get<Position[]>('/position');

    return data;
};
