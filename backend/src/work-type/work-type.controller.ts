import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
} from '@nestjs/common';
import { WorkTypeService } from './work-type.service';
import { CreateWorkTypeDto, UpdateWorkTypeDto } from './dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('work-type')
@Controller('work-type')
export class WorkTypeController {
    constructor(private readonly service: WorkTypeService) {}

    @Get()
    @ApiOperation({ summary: 'Get all work types' })
    findAll() {
        return this.service.findAll();
    }

    @Post()
    @ApiOperation({ summary: 'Create a work type' })
    create(@Body() body: CreateWorkTypeDto) {
        return this.service.create(body);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a work type' })
    update(@Param('id') id: string, @Body() body: UpdateWorkTypeDto) {
        return this.service.update(id, body);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a work type' })
    delete(@Param('id') id: string) {
        return this.service.delete(id);
    }
}
