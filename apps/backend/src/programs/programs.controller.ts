import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('programs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('programs')
export class ProgramsController {
  constructor(private readonly programsService: ProgramsService) {}

  @Post()
  @Roles('admin', 'program_manager')
  @ApiOperation({ summary: 'Create program' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateProgramDto,
  ) {
    return this.programsService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List programs' })
  findAll(@TenantId() tenantId: string) {
    return this.programsService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get program by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.programsService.findOne(tenantId, id);
  }

  @Put(':id')
  @Roles('admin', 'program_manager')
  @ApiOperation({ summary: 'Update program' })
  update(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdateProgramDto,
  ) {
    return this.programsService.update(tenantId, id, dto, user.userId);
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Archive program' })
  remove(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
  ) {
    return this.programsService.remove(tenantId, id, user.userId);
  }
}
