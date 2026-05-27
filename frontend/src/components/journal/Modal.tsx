import { Modal, Box } from '@mui/material';

import { useQuery } from '@tanstack/react-query';

import { JournalForm } from './Form';

import { getJournalById } from '../../api/journal.api';

interface Props {
    open: boolean;

    onClose: () => void;

    onSubmit: (data: any) => void;

    journalId?: string | null;
}

export const JournalModal = ({ open, onClose, onSubmit, journalId }: Props) => {
    const { data: journal } = useQuery({
        queryKey: ['journal', journalId],

        queryFn: () => getJournalById(journalId!),

        enabled: !!journalId,
    });

    return (
        <Modal open={open} onClose={onClose}>
            <Box
                sx={{
                    width: 500,

                    bgcolor: 'white',

                    p: 4,

                    borderRadius: 2,

                    position: 'absolute',

                    top: '50%',
                    left: '50%',

                    transform: 'translate(-50%, -50%)',
                }}
            >
                <JournalForm initialData={journal} onSubmit={onSubmit} />
            </Box>
        </Modal>
    );
};
