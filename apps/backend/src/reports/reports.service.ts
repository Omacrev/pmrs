import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async getExecutiveDashboard(tenantId: string) {
    const [
      totalStudents,
      activeCohorts,
      openIncidents,
      pendingApprovals,
      totalPrograms,
      totalCourses,
    ] = await Promise.all([
      this.prisma.student.count({ where: { tenantId, status: 'active' } }),
      this.prisma.cohort.count({ where: { tenantId, status: 'active' } }),
      this.prisma.incident.count({ where: { tenantId, status: 'open' } }),
      this.prisma.curriculumChangeRequest.count({
        where: { tenantId, workflowStatus: 'pending' },
      }),
      this.prisma.program.count({ where: { tenantId, status: 'active' } }),
      this.prisma.course.count({ where: { tenantId, status: 'active' } }),
    ]);

    return {
      totalStudents,
      activeCohorts,
      openIncidents,
      pendingApprovals,
      totalPrograms,
      totalCourses,
    };
  }

  async getProgramManagerDashboard(tenantId: string) {
    const [pendingEscalations, recentAttendanceSessions, overdueAssessments] = await Promise.all([
      this.prisma.escalation.count({ where: { tenantId, escalationStatus: 'open' } }),
      this.prisma.attendanceSession.count({ where: { tenantId } }),
      this.prisma.assessment.count({
        where: { tenantId, dueDate: { lt: new Date() } },
      }),
    ]);

    return {
      pendingEscalations,
      recentAttendanceSessions,
      overdueAssessments,
    };
  }

  async getComplianceDashboard(tenantId: string) {
    const [openIncidents, pendingPolicies, pendingCurriculumApprovals, totalAudits] =
      await Promise.all([
        this.prisma.incident.count({ where: { tenantId, status: 'open' } }),
        this.prisma.policy.count({ where: { tenantId, approvalStatus: 'draft' } }),
        this.prisma.curriculumChangeRequest.count({
          where: { tenantId, workflowStatus: { in: ['pending', 'submitted'] } },
        }),
        this.prisma.audit.count({ where: { tenantId } }),
      ]);

    return {
      openIncidents,
      pendingPolicies,
      pendingCurriculumApprovals,
      totalAudits,
    };
  }
}
