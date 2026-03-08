import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EscalationsService } from './escalations.service';
import { CreateEscalationDto } from './dto/create-escalation.dto';
import { UpdateEscalationDto } from './dto/update-escalation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('escalations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('escalations')
export class EscalationsController {
  constructor(private readonly escalationsService: EscalationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create escalation' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateEscalationDto,
  ) {
    return this.escalationsService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List escalations' })
  findAll(@TenantId() tenantId: string) {
    return this.escalationsService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get escalation by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.escalationsService.findOne(tenantId, id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update escalation' })
  update(@TenantId() tenantId: string, @Param('id') id: string, @Body() dto: UpdateEscalationDto) {
    return this.escalationsService.update(tenantId, id, dto);
  }
}
