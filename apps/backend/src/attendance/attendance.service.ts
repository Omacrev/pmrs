import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAttendanceSessionDto } from './dto/create-attendance-session.dto';
import { RecordAttendanceDto } from './dto/record-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(tenantId: string, dto: CreateAttendanceSessionDto, createdBy: string) {
    return this.prisma.attendanceSession.create({
      data: { ...dto, tenantId, createdBy },
    });
  }

  async findAllSessions(tenantId: string) {
    return this.prisma.attendanceSession.findMany({
      where: { tenantId },
      include: { course: true, cohort: true, trainer: true },
      orderBy: { sessionDate: 'desc' },
    });
  }

  async findOneSession(tenantId: string, id: string) {
    const session = await this.prisma.attendanceSession.findFirst({
      where: { id, tenantId },
      include: {
        course: true,
        cohort: true,
        trainer: true,
        attendanceRecords: { include: { student: { include: { user: true } } } },
      },
    });
    if (!session) throw new NotFoundException('Attendance session not found');
    return session;
  }

  async recordAttendance(tenantId: string, dto: RecordAttendanceDto) {
    return this.prisma.attendanceRecord.create({
      data: { ...dto, tenantId },
    });
  }

  async bulkRecordAttendance(
    tenantId: string,
    sessionId: string,
    records: Array<{ studentId: string; attendanceStatus: string; remarks?: string }>,
  ) {
    return this.prisma.attendanceRecord.createMany({
      data: records.map((r) => ({
        ...r,
        tenantId,
        attendanceSessionId: sessionId,
      })),
    });
  }
}
