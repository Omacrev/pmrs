import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('executive')
  @Roles('admin', 'executive', 'super_admin')
  @ApiOperation({ summary: 'Executive dashboard data' })
  getExecutiveDashboard(@TenantId() tenantId: string) {
    return this.reportsService.getExecutiveDashboard(tenantId);
  }

  @Get('program-manager')
  @Roles('admin', 'program_manager')
  @ApiOperation({ summary: 'Program manager dashboard data' })
  getProgramManagerDashboard(@TenantId() tenantId: string) {
    return this.reportsService.getProgramManagerDashboard(tenantId);
  }

  @Get('compliance')
  @Roles('admin', 'compliance_officer', 'executive')
  @ApiOperation({ summary: 'Compliance dashboard data' })
  getComplianceDashboard(@TenantId() tenantId: string) {
    return this.reportsService.getComplianceDashboard(tenantId);
  }
}
