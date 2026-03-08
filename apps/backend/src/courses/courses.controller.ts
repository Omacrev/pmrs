import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('courses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @Roles('admin', 'program_manager', 'curriculum_manager')
  @ApiOperation({ summary: 'Create course' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateCourseDto,
  ) {
    return this.coursesService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List courses' })
  findAll(@TenantId() tenantId: string) {
    return this.coursesService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get course by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.coursesService.findOne(tenantId, id);
  }

  @Put(':id')
  @Roles('admin', 'program_manager', 'curriculum_manager')
  @ApiOperation({ summary: 'Update course' })
  update(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.coursesService.update(tenantId, id, dto, user.userId);
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Archive course' })
  remove(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
  ) {
    return this.coursesService.remove(tenantId, id, user.userId);
  }
}
