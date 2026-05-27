import { useState } from 'react';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Container, Typography, Button, Paper } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import {
    getJournals,
    deleteJournal,
    createJournal,
    updateJournal,
} from '../api/journal.api';

import { JournalTable } from '../components/journal/Table';
import { JournalModal } from '../components/journal/Modal';
import { ConfirmModal } from '../components/common/ConfirmModal';

export const JournalPage = () => {
    const queryClient = useQueryClient();

    const [open, setOpen] = useState(false);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const [editJournalId, setEditJournalId] = useState<string | null>(null);
    const isEditMode = !!editJournalId;

    const [sort, setSort] = useState<'asc' | 'desc'>('desc');

    const { data = [] } = useQuery({
        queryKey: ['journals', sort],

        queryFn: () => getJournals(sort),
    });

    const createMutation = useMutation({
        mutationFn: createJournal,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['journals'] });
            handleCloseModal();
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: any) => updateJournal(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['journals'] });
            handleCloseModal();
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteJournal,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['journals'] });
        },
    });

    const handleOpenCreate = () => {
        setEditJournalId(null);
        setOpen(true);
    };

    const handleEditClick = (journal: any) => {
        setEditJournalId(journal.id);

        setOpen(true);
    };

    const handleCloseModal = () => {
        setOpen(false);
        setEditJournalId(null);
    };

    const handleSubmit = (data: any) => {
        if (isEditMode) {
            updateMutation.mutate({
                id: editJournalId,
                data,
            });
        } else {
            createMutation.mutate(data);
        }
    };

    const handleDeleteClick = (id: string) => {
        setSelectedId(id);
        setConfirmOpen(true);
    };

    const handleCloseConfirm = () => {
        setConfirmOpen(false);
        setSelectedId(null);
    };

    const handleConfirmDelete = () => {
        if (!selectedId) return;

        deleteMutation.mutate(selectedId, {
            onSuccess: () => {
                handleCloseConfirm();
            },
        });
    };

    const handleSort = () => {
        setSort((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    };

    return (
        <Container sx={{ mt: 5 }}>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 20,
                }}
            >
                <Typography variant="h4">Журнал работ</Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpenCreate}
                >
                    Добавить
                </Button>
            </div>

            <Paper sx={{ p: 2 }}>
                <JournalTable
                    journals={data}
                    sort={sort}
                    onSort={handleSort}
                    onDelete={handleDeleteClick}
                    onEdit={handleEditClick}
                />
            </Paper>

            <JournalModal
                open={open}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                journalId={editJournalId}
            />

            <ConfirmModal
                open={confirmOpen}
                onClose={handleCloseConfirm}
                onConfirm={handleConfirmDelete}
            />
        </Container>
    );
};
