import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    Query,
} from '@nestjs/common';
import { JournalService } from './journal.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateJournalDto, UpdateJournalDto } from './dto';

@ApiTags('journal')
@Controller('journal')
export class JournalController {
    constructor(private readonly service: JournalService) {}

    @Get()
    @ApiOperation({ summary: 'Get all journal entries' })
    findAll(@Query('sort') sort: 'asc' | 'desc') {
        return this.service.findAll(sort);
    }

    @Post()
    @ApiOperation({ summary: 'Create a journal entry' })
    create(@Body() body: CreateJournalDto) {
        return this.service.create(body);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Get journal entry by id',
    })
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a journal entry' })
    update(@Param('id') id: string, @Body() body: UpdateJournalDto) {
        return this.service.update(id, body);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a journal entry' })
    delete(@Param('id') id: string) {
        return this.service.delete(id);
    }
}
