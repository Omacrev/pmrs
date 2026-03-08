import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { TenantsModule } from './tenants/tenants.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { DepartmentsModule } from './departments/departments.module';
import { ProgramsModule } from './programs/programs.module';
import { CoursesModule } from './courses/courses.module';
import { CurriculumGovernanceModule } from './curriculum-governance/curriculum-governance.module';
import { ApplicationsModule } from './applications/applications.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { AttendanceModule } from './attendance/attendance.module';
import { AssessmentsModule } from './assessments/assessments.module';
import { MessagingModule } from './messaging/messaging.module';
import { EscalationsModule } from './escalations/escalations.module';
import { ComplianceModule } from './compliance/compliance.module';
import { PoliciesModule } from './policies/policies.module';
import { HrModule } from './hr/hr.module';
import { AccountingModule } from './accounting/accounting.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AuditModule } from './audit/audit.module';
import { ReportsModule } from './reports/reports.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),

    // Core infrastructure
    PrismaModule,

    // Domain modules
    AuthModule,
    TenantsModule,
    UsersModule,
    RolesModule,
    DepartmentsModule,
    ProgramsModule,
    CoursesModule,
    CurriculumGovernanceModule,
    ApplicationsModule,
    EnrollmentsModule,
    AttendanceModule,
    AssessmentsModule,
    MessagingModule,
    EscalationsModule,
    ComplianceModule,
    PoliciesModule,
    HrModule,
    AccountingModule,
    NotificationsModule,
    AuditModule,
    ReportsModule,
    AdminModule,
  ],
})
export class AppModule {}
