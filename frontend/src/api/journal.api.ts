import { api } from './axios';

import type { Journal } from '../types/journal.types';

export const getJournals = async (sort: 'asc' | 'desc' = 'desc') => {
    const { data } = await api.get<Journal[]>('/journal', {
        params: {
            sort,
        },
    });

    return data;
};

export const getJournalById = async (id: string) => {
    const { data } = await api.get(`/journal/${id}`);

    return data;
};

export const createJournal = async (body: Journal) => {
    const { data } = await api.post('/journal', body);

    return data;
};

export const updateJournal = async (id: string, body: Journal) => {
    const { data } = await api.put(`/journal/${id}`, body);

    return data;
};

export const deleteJournal = async (id: string) => {
    const { data } = await api.delete(`/journal/${id}`);

    return data;
};
