import { Modal, Box, Typography, Button } from '@mui/material';

interface Props {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export const ConfirmModal = ({ open, onClose, onConfirm }: Props) => {
    return (
        <Modal open={open} onClose={onClose}>
            <Box
                sx={{
                    width: 400,
                    bgcolor: 'white',
                    p: 4,
                    borderRadius: 2,
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                }}
            >
                <Typography variant="h6">
                    Вы уверены что хотите удалить запись?
                </Typography>

                <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                    <Button variant="outlined" onClick={onClose}>
                        Отмена
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={onConfirm}
                    >
                        Удалить
                    </Button>
                </div>
            </Box>
        </Modal>
    );
};
