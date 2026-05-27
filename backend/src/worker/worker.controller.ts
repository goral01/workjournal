import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
} from '@nestjs/common';
import { WorkerService } from './worker.service';
import { CreateWorkerDto, UpdateWorkerDto } from './dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('worker')
@Controller('worker')
export class WorkerController {
    constructor(private readonly service: WorkerService) {}

    @Get()
    @ApiOperation({ summary: 'Get all workers' })
    findAll() {
        return this.service.findAll();
    }

    @Post()
    @ApiOperation({ summary: 'Create a worker' })
    create(@Body() body: CreateWorkerDto) {
        return this.service.create(body);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a worker' })
    update(@Param('id') id: string, @Body() body: UpdateWorkerDto) {
        return this.service.update(id, body);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a worker' })
    delete(@Param('id') id: string) {
        return this.service.delete(id);
    }
}
