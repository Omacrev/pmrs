import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceSessionDto } from './dto/create-attendance-session.dto';
import { RecordAttendanceDto } from './dto/record-attendance.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('attendance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('sessions')
  @Roles('trainer', 'admin')
  @ApiOperation({ summary: 'Create attendance session' })
  createSession(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateAttendanceSessionDto,
  ) {
    return this.attendanceService.createSession(tenantId, dto, user.userId);
  }

  @Get('sessions')
  @ApiOperation({ summary: 'List attendance sessions' })
  findAllSessions(@TenantId() tenantId: string) {
    return this.attendanceService.findAllSessions(tenantId);
  }

  @Get('sessions/:id')
  @ApiOperation({ summary: 'Get session with records' })
  findOneSession(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.attendanceService.findOneSession(tenantId, id);
  }

  @Post('records')
  @Roles('trainer', 'admin')
  @ApiOperation({ summary: 'Record attendance' })
  recordAttendance(@TenantId() tenantId: string, @Body() dto: RecordAttendanceDto) {
    return this.attendanceService.recordAttendance(tenantId, dto);
  }
}
