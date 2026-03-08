import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuditService } from './audit.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('audit')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get('logs')
  @Roles('admin', 'super_admin', 'compliance_officer')
  @ApiOperation({ summary: 'List audit logs' })
  findAll(
    @TenantId() tenantId: string,
    @Query('userId') userId?: string,
    @Query('moduleName') moduleName?: string,
  ) {
    return this.auditService.findAll(tenantId, { userId, moduleName });
  }

  @Get('login-logs')
  @Roles('admin', 'super_admin')
  @ApiOperation({ summary: 'List login logs' })
  findLoginLogs(@TenantId() tenantId: string) {
    return this.auditService.findLoginLogs(tenantId);
  }
}
