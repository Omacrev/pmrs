import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  @Roles('super_admin')
  @ApiOperation({ summary: 'System-wide statistics' })
  getSystemStats() {
    return this.adminService.getSystemStats();
  }

  @Get('api-keys')
  @Roles('admin', 'super_admin')
  @ApiOperation({ summary: 'List API keys' })
  getApiKeys(@TenantId() tenantId: string) {
    return this.adminService.getApiKeys(tenantId);
  }

  @Get('webhook-events')
  @Roles('admin', 'super_admin')
  @ApiOperation({ summary: 'List webhook events' })
  getWebhookEvents(@TenantId() tenantId: string) {
    return this.adminService.getWebhookEvents(tenantId);
  }
}
