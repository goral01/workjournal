import { api } from './axios';

import type { Worker } from '../types/worker.types';

export const getWorkers = async () => {
    const { data } = await api.get<Worker[]>('/worker');

    return data;
};
