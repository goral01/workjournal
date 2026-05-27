import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
} from '@nestjs/common';
import { PositionService } from './position.service';
import { CreatePositionDto, UpdatePositionDto } from './dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('position')
@Controller('position')
export class PositionController {
    constructor(private readonly service: PositionService) {}

    @Get()
    @ApiOperation({ summary: 'Get all positions' })
    findAll() {
        return this.service.findAll();
    }

    @Post()
    @ApiOperation({ summary: 'Create a position' })
    create(@Body() body: CreatePositionDto) {
        return this.service.create(body);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a position' })
    update(@Param('id') id: string, @Body() body: UpdatePositionDto) {
        return this.service.update(id, body);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a position' })
    delete(@Param('id') id: string) {
        return this.service.delete(id);
    }
}
