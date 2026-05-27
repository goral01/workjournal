import { useEffect } from 'react';

import { useForm, Controller } from 'react-hook-form';

import { TextField, Button, MenuItem } from '@mui/material';

import { useQuery } from '@tanstack/react-query';

import { Units } from '../../shared/units';

import { getWorkers } from '../../api/worker.api';
import { getWorkTypes } from '../../api/workType.api';

import type { Journal } from '../../types/journal.types';
import type { FormData } from '../../types/formData.types';

interface Props {
    onSubmit: (data: FormData) => void;

    initialData?: Partial<Journal> | null;
}

const emptyForm: FormData = {
    date: '',
    volume: 0,
    unit: '',
    workerId: '',
    workTypeId: '',
};

export const JournalForm = ({ onSubmit, initialData }: Props) => {
    const { register, handleSubmit, reset, control } = useForm<FormData>({
        defaultValues: emptyForm,
    });

    const { data: workers = [] } = useQuery({
        queryKey: ['workers'],
        queryFn: getWorkers,
    });

    const { data: workTypes = [] } = useQuery({
        queryKey: ['work-types'],
        queryFn: getWorkTypes,
    });

    useEffect(() => {
        if (initialData) {
            reset({
                date: initialData.date ? initialData.date.slice(0, 10) : '',

                volume: initialData.volume ?? 0,

                unit: initialData.unit ?? '',

                workerId: initialData.workerId ?? '',

                workTypeId: initialData.workTypeId ?? '',
            });
        } else {
            reset(emptyForm);
        }
    }, [initialData, reset]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
                fullWidth
                type="date"
                margin="normal"
                label="Дата"
                slotProps={{
                    inputLabel: {
                        shrink: true,
                    },
                }}
                {...register('date', {
                    required: 'Дата обязательна',
                })}
            />

            <TextField
                fullWidth
                type="number"
                margin="normal"
                label="Объём"
                {...register('volume', {
                    valueAsNumber: true,

                    required: 'Объём обязателен',

                    min: {
                        value: 0,

                        message: 'Объём не может быть отрицательным',
                    },
                })}
            />

            <Controller
                name="unit"
                control={control}
                rules={{
                    required: 'Единица измерения обязательна',
                }}
                render={({ field }) => (
                    <TextField
                        select
                        fullWidth
                        margin="normal"
                        label="Единица измерения"
                        {...field}
                    >
                        <MenuItem value="">
                            <em>Не выбрано</em>
                        </MenuItem>

                        {Object.values(Units).map((unit) => (
                            <MenuItem key={unit} value={unit}>
                                {unit}
                            </MenuItem>
                        ))}
                    </TextField>
                )}
            />

            <Controller
                name="workerId"
                control={control}
                rules={{
                    required: 'Работник обязателен',
                }}
                render={({ field }) => (
                    <TextField
                        select
                        fullWidth
                        margin="normal"
                        label="Работник"
                        {...field}
                    >
                        <MenuItem value="">
                            <em>Не выбрано</em>
                        </MenuItem>

                        {workers.map((worker) => (
                            <MenuItem key={worker.id} value={worker.id}>
                                {worker.fullName} ({worker.position.name})
                            </MenuItem>
                        ))}
                    </TextField>
                )}
            />

            <Controller
                name="workTypeId"
                control={control}
                rules={{
                    required: 'Тип работы обязателен',
                }}
                render={({ field }) => (
                    <TextField
                        select
                        fullWidth
                        margin="normal"
                        label="Тип работы"
                        {...field}
                    >
                        <MenuItem value="">
                            <em>Не выбрано</em>
                        </MenuItem>

                        {workTypes.map((type) => (
                            <MenuItem key={type.id} value={type.id}>
                                {type.name}
                            </MenuItem>
                        ))}
                    </TextField>
                )}
            />

            <Button fullWidth variant="contained" type="submit" sx={{ mt: 3 }}>
                Сохранить
            </Button>
        </form>
    );
};
