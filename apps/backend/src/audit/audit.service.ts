import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async log(data: {
    tenantId: string;
    userId: string;
    actionType: string;
    moduleName: string;
    recordType: string;
    recordId: string;
    beforeStateJson?: string;
    afterStateJson?: string;
    ipAddress?: string;
    userAgent?: string;
  }) {
    return this.prisma.auditLog.create({ data });
  }

  async findAll(tenantId: string, filters?: { userId?: string; moduleName?: string }) {
    return this.prisma.auditLog.findMany({
      where: {
        tenantId,
        ...(filters?.userId && { userId: filters.userId }),
        ...(filters?.moduleName && { moduleName: filters.moduleName }),
      },
      include: { user: true },
      orderBy: { actionAt: 'desc' },
      take: 100,
    });
  }

  async findLoginLogs(tenantId: string) {
    return this.prisma.loginLog.findMany({
      where: { tenantId },
      include: { user: true },
      orderBy: { loggedAt: 'desc' },
      take: 100,
    });
  }
}
