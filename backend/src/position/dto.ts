import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreatePositionDto {
    @ApiProperty()
    @IsString()
    name!: string;
}

export class UpdatePositionDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name?: string;
}
