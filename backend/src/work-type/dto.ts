import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateWorkTypeDto {
    @ApiProperty()
    @IsString()
    name!: string;
}

export class UpdateWorkTypeDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name?: string;
}
