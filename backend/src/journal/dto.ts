import {
    IsDateString,
    IsEnum,
    IsNumber,
    IsOptional,
    IsString,
} from 'class-validator';
import { Unit } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateJournalDto {
    @ApiProperty()
    @IsDateString()
    date!: string;

    @ApiProperty()
    @IsNumber()
    volume!: number;

    @ApiProperty({ enum: Unit })
    @IsEnum(Unit)
    unit!: Unit;

    @ApiProperty()
    @IsString()
    workerId!: string;

    @ApiProperty()
    @IsString()
    workTypeId!: string;
}

export class UpdateJournalDto {
    @ApiProperty()
    @IsOptional()
    @IsDateString()
    date?: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    volume?: number;

    @ApiProperty({ enum: Unit })
    @IsOptional()
    @IsEnum(Unit)
    unit?: Unit;

    @ApiProperty()
    @IsOptional()
    @IsString()
    workerId?: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    workTypeId?: string;
}
