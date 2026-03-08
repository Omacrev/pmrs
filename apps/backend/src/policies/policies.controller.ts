import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PoliciesService } from './policies.service';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { UpdatePolicyDto } from './dto/update-policy.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('policies')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('policies')
export class PoliciesController {
  constructor(private readonly policiesService: PoliciesService) {}

  @Post()
  @Roles('admin', 'compliance_officer')
  @ApiOperation({ summary: 'Create policy' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreatePolicyDto,
  ) {
    return this.policiesService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List policies' })
  findAll(@TenantId() tenantId: string) {
    return this.policiesService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get policy by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.policiesService.findOne(tenantId, id);
  }

  @Put(':id')
  @Roles('admin', 'compliance_officer')
  @ApiOperation({ summary: 'Update policy' })
  update(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdatePolicyDto,
  ) {
    return this.policiesService.update(tenantId, id, dto, user.userId);
  }

  @Post(':id/acknowledge')
  @ApiOperation({ summary: 'Acknowledge policy version' })
  acknowledge(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') policyVersionId: string,
  ) {
    return this.policiesService.acknowledge(tenantId, policyVersionId, user.userId);
  }
}
