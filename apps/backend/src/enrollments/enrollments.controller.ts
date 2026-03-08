import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EnrollmentsService } from './enrollments.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('enrollments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  @Roles('admin', 'registrar')
  @ApiOperation({ summary: 'Create enrollment' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateEnrollmentDto,
  ) {
    return this.enrollmentsService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List enrollments' })
  findAll(@TenantId() tenantId: string) {
    return this.enrollmentsService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get enrollment by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.enrollmentsService.findOne(tenantId, id);
  }

  @Put(':id')
  @Roles('admin', 'registrar')
  @ApiOperation({ summary: 'Update enrollment' })
  update(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdateEnrollmentDto,
  ) {
    return this.enrollmentsService.update(tenantId, id, dto, user.userId);
  }
}
