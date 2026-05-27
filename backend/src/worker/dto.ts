import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateWorkerDto {
    @ApiProperty()
    @IsString()
    fullName!: string;

    @ApiProperty()
    @IsString()
    positionId!: string;
}

export class UpdateWorkerDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    fullName?: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    positionId?: string;
}
