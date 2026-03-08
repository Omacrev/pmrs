import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CurriculumGovernanceService } from './curriculum-governance.service';
import { CreateChangeRequestDto } from './dto/create-change-request.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { CreateMinistrySubmissionDto } from './dto/create-ministry-submission.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('curriculum-governance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('curriculum-governance')
export class CurriculumGovernanceController {
  constructor(private readonly service: CurriculumGovernanceService) {}

  @Post('change-requests')
  @Roles('curriculum_manager', 'program_manager', 'admin')
  @ApiOperation({ summary: 'Create curriculum change request' })
  createChangeRequest(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateChangeRequestDto,
  ) {
    return this.service.createChangeRequest(tenantId, dto, user.userId);
  }

  @Get('change-requests')
  @ApiOperation({ summary: 'List all change requests' })
  findAllChangeRequests(@TenantId() tenantId: string) {
    return this.service.findAllChangeRequests(tenantId);
  }

  @Get('change-requests/:id')
  @ApiOperation({ summary: 'Get change request details' })
  findOneChangeRequest(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.service.findOneChangeRequest(tenantId, id);
  }

  @Post('reviews')
  @Roles('curriculum_manager', 'executive', 'admin')
  @ApiOperation({ summary: 'Submit curriculum review' })
  createReview(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateReviewDto,
  ) {
    return this.service.createReview(tenantId, dto, user.userId);
  }

  @Post('ministry-submissions')
  @Roles('admin', 'curriculum_manager')
  @ApiOperation({ summary: 'Submit to ministry for approval' })
  createMinistrySubmission(@TenantId() tenantId: string, @Body() dto: CreateMinistrySubmissionDto) {
    return this.service.createMinistrySubmission(tenantId, dto);
  }

  @Get('ministry-submissions')
  @ApiOperation({ summary: 'List ministry submissions' })
  findAllMinistrySubmissions(@TenantId() tenantId: string) {
    return this.service.findAllMinistrySubmissions(tenantId);
  }
}
