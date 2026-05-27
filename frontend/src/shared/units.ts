export const Units = {
    M3: 'M3',
    M2: 'M2',
    M: 'M',
    KG: 'KG',
    T: 'T',
    PCS: 'PCS',
} as const;

export type Unit = (typeof Units)[keyof typeof Units];
