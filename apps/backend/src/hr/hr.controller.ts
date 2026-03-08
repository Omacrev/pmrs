import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { HrService } from './hr.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('hr')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('hr')
export class HrController {
  constructor(private readonly hrService: HrService) {}

  @Post('employees')
  @Roles('admin', 'hr_manager')
  @ApiOperation({ summary: 'Create employee record' })
  createEmployee(@TenantId() tenantId: string, @Body() dto: CreateEmployeeDto) {
    return this.hrService.createEmployee(tenantId, dto);
  }

  @Get('employees')
  @Roles('admin', 'hr_manager')
  @ApiOperation({ summary: 'List employees' })
  findAllEmployees(@TenantId() tenantId: string) {
    return this.hrService.findAllEmployees(tenantId);
  }

  @Get('employees/:id')
  @ApiOperation({ summary: 'Get employee by ID' })
  findOneEmployee(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.hrService.findOneEmployee(tenantId, id);
  }

  @Post('leave-requests')
  @ApiOperation({ summary: 'Submit leave request' })
  createLeaveRequest(@TenantId() tenantId: string, @Body() dto: CreateLeaveRequestDto) {
    return this.hrService.createLeaveRequest(tenantId, dto);
  }

  @Get('leave-requests')
  @ApiOperation({ summary: 'List leave requests' })
  findAllLeaveRequests(@TenantId() tenantId: string) {
    return this.hrService.findAllLeaveRequests(tenantId);
  }

  @Put('leave-requests/:id/approve')
  @Roles('admin', 'hr_manager')
  @ApiOperation({ summary: 'Approve/reject leave request' })
  updateLeaveRequest(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.hrService.updateLeaveRequest(tenantId, id, 'approved');
  }
}
