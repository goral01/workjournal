import { api } from './axios';

import type { WorkType } from '../types/workType.types';

export const getWorkTypes = async () => {
    const { data } = await api.get<WorkType[]>('/work-type');

    return data;
};
