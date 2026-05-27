import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    Button,
    TableSortLabel,
} from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import type { Journal } from '../../types/journal.types';

interface Props {
    journals: Journal[];

    sort: 'asc' | 'desc';

    onSort: () => void;

    onDelete: (id: string) => void;

    onEdit: (journal: Journal) => void;
}

export const JournalTable = ({
    journals,
    sort,
    onSort,
    onDelete,
    onEdit,
}: Props) => {
    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell sortDirection={sort}>
                        <TableSortLabel
                            active
                            direction={sort}
                            onClick={onSort}
                        >
                            Дата
                        </TableSortLabel>
                    </TableCell>

                    <TableCell>Работник</TableCell>

                    <TableCell>Должность</TableCell>

                    <TableCell>Работа</TableCell>

                    <TableCell>Объём</TableCell>

                    <TableCell>Ед.</TableCell>

                    <TableCell />
                </TableRow>
            </TableHead>

            <TableBody>
                {journals.map((journal) => (
                    <TableRow key={journal.id}>
                        <TableCell>
                            {new Date(journal.date).toLocaleDateString()}
                        </TableCell>

                        <TableCell>{journal.worker.fullName}</TableCell>

                        <TableCell>{journal.worker.position.name}</TableCell>

                        <TableCell>{journal.workType.name}</TableCell>

                        <TableCell>{journal.volume}</TableCell>

                        <TableCell>{journal.unit}</TableCell>

                        <TableCell>
                            <div
                                style={{
                                    display: 'flex',
                                    gap: 10,
                                }}
                            >
                                <Button
                                    variant="outlined"
                                    startIcon={<EditIcon />}
                                    onClick={() => onEdit(journal)}
                                >
                                    Изменить
                                </Button>

                                <IconButton
                                    color="error"
                                    onClick={() => onDelete(journal.id)}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};
