import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AssessmentsService } from './assessments.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { SubmitAssessmentDto } from './dto/submit-assessment.dto';
import { GradeAssessmentDto } from './dto/grade-assessment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('assessments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  @Post()
  @Roles('trainer', 'admin', 'program_manager')
  @ApiOperation({ summary: 'Create assessment' })
  create(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateAssessmentDto,
  ) {
    return this.assessmentsService.create(tenantId, dto, user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'List assessments' })
  findAll(@TenantId() tenantId: string) {
    return this.assessmentsService.findAll(tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get assessment by ID' })
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.assessmentsService.findOne(tenantId, id);
  }

  @Put(':id')
  @Roles('trainer', 'admin')
  @ApiOperation({ summary: 'Update assessment' })
  update(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdateAssessmentDto,
  ) {
    return this.assessmentsService.update(tenantId, id, dto, user.userId);
  }

  @Post('submit')
  @Roles('student')
  @ApiOperation({ summary: 'Submit assessment' })
  submit(@TenantId() tenantId: string, @Body() dto: SubmitAssessmentDto) {
    return this.assessmentsService.submitAssessment(tenantId, dto);
  }

  @Post('grade')
  @Roles('trainer', 'admin')
  @ApiOperation({ summary: 'Grade assessment' })
  grade(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: GradeAssessmentDto,
  ) {
    return this.assessmentsService.gradeAssessment(tenantId, dto, user.userId);
  }
}
