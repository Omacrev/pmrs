import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ComplianceService } from './compliance.service';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentDto } from './dto/update-incident.dto';
import { CreateRiskDto } from './dto/create-risk.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('compliance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('compliance')
export class ComplianceController {
  constructor(private readonly complianceService: ComplianceService) {}

  @Post('incidents')
  @ApiOperation({ summary: 'Report incident' })
  createIncident(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateIncidentDto,
  ) {
    return this.complianceService.createIncident(tenantId, dto, user.userId);
  }

  @Get('incidents')
  @ApiOperation({ summary: 'List incidents' })
  findAllIncidents(@TenantId() tenantId: string) {
    return this.complianceService.findAllIncidents(tenantId);
  }

  @Get('incidents/:id')
  @ApiOperation({ summary: 'Get incident by ID' })
  findOneIncident(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.complianceService.findOneIncident(tenantId, id);
  }

  @Put('incidents/:id')
  @Roles('admin', 'compliance_officer')
  @ApiOperation({ summary: 'Update incident' })
  updateIncident(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: UpdateIncidentDto,
  ) {
    return this.complianceService.updateIncident(tenantId, id, dto);
  }

  @Post('risks')
  @Roles('admin', 'compliance_officer')
  @ApiOperation({ summary: 'Register risk' })
  createRisk(@TenantId() tenantId: string, @Body() dto: CreateRiskDto) {
    return this.complianceService.createRisk(tenantId, dto);
  }

  @Get('risks')
  @ApiOperation({ summary: 'List risk register' })
  findAllRisks(@TenantId() tenantId: string) {
    return this.complianceService.findAllRisks(tenantId);
  }

  @Get('audits')
  @Roles('admin', 'compliance_officer', 'executive')
  @ApiOperation({ summary: 'List audits' })
  findAllAudits(@TenantId() tenantId: string) {
    return this.complianceService.findAllAudits(tenantId);
  }
}
